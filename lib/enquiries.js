/**
 * Port of App\Http\Controllers\EnquiriesController@store.
 * Validates the enquiry, stores it in the `enquiries` MySQL table, emails it to
 * the contact address and marks the visitor so /thankyou can be viewed.
 */
import nodemailer from "nodemailer";
import mysql from "mysql2/promise";

export const THANKYOU_COOKIE = "contactSubmitted";

// Laravel rules, in the same order (the order also drives the email body).
const RULES = {
  first_name: { required: true, max: 255 },
  last_name: { required: true, max: 255 },
  email: { required: true, email: true },
  phone: { required: false, max: 20 },
  role: { required: true, max: 255 },
  institution: { required: true, max: 255 },
  type: { required: true, max: 255 },
  location: { required: true, max: 255 },
  students: { required: true, max: 255 },
  solution_interest: { required: true, max: 255 },
  implementation_time: { required: true, max: 255 },
  comment: { required: false },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const label = (key) => key.replaceAll("_", " ");

/**
 * @param {Record<string, unknown>} input
 * @returns {{ data?: Record<string, any>, errors?: Record<string, string[]> }}
 */
export function validate(input) {
  const errors = {};
  const data = {};
  for (const [key, rule] of Object.entries(RULES)) {
    let value = input[key];
    // TrimStrings + ConvertEmptyStringsToNull middleware
    if (typeof value === "string") value = value.trim();
    if (value === "" || value === undefined) value = null;

    if (value === null) {
      if (rule.required) errors[key] = [`The ${label(key)} field is required.`];
      else data[key] = null;
      continue;
    }
    if (typeof value !== "string") {
      errors[key] = [`The ${label(key)} field must be a string.`];
      continue;
    }
    if (rule.email && !EMAIL_RE.test(value)) {
      errors[key] = [`The ${label(key)} field must be a valid email address.`];
      continue;
    }
    if (rule.max && [...value].length > rule.max) {
      errors[key] = [`The ${label(key)} field must not be greater than ${rule.max} characters.`];
      continue;
    }
    data[key] = value;
  }
  if (Object.keys(errors).length) return { errors };

  // frontend "type" -> DB column "organization_type"
  data.organization_type = data.type;
  delete data.type;
  data.students = parseInt(String(data.students).replace(/[^0-9]/g, ""), 10) || 0;
  return { data };
}

let pool;
function db() {
  if (!process.env.DB_HOST) return null;
  pool ??= mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    connectionLimit: 5,
    timezone: "Z",
  });
  return pool;
}

export async function saveEnquiry(data) {
  const conn = db();
  if (!conn) {
    console.warn("enquiries: DB_HOST not set, enquiry not stored in the database");
    return;
  }
  const now = new Date();
  const row = { ...data, created_at: now, updated_at: now };
  const cols = Object.keys(row);
  await conn.execute(
    `INSERT INTO enquiries (${cols.map((c) => `\`${c}\``).join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`,
    cols.map((c) => row[c]),
  );
}

const escapeHtml = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
const ucwords = (s) => s.replace(/(^|\s)(\S)/g, (_, sp, c) => sp + c.toUpperCase());

let transport;
export async function sendEnquiryMail(data) {
  if (!process.env.MAIL_HOST) {
    console.warn("enquiries: MAIL_HOST not set, enquiry email not sent");
    return;
  }
  const encryption = (process.env.MAIL_ENCRYPTION || "").toLowerCase();
  transport ??= nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT || 587),
    secure: encryption === "ssl" || Number(process.env.MAIL_PORT) === 465,
    requireTLS: encryption === "tls",
    auth: process.env.MAIL_USERNAME
      ? { user: process.env.MAIL_USERNAME, pass: process.env.MAIL_PASSWORD }
      : undefined,
  });

  const html = Object.entries(data)
    .map(
      ([key, value]) => `
                    <p>
                        <strong>${ucwords(key.replaceAll("_", " "))}:</strong> ${escapeHtml(value)}</p>
                `,
    )
    .join("");

  await transport.sendMail({
    from: {
      name: process.env.MAIL_FROM_NAME || "Makerspace Masters",
      address: process.env.MAIL_FROM_ADDRESS || process.env.MAIL_USERNAME,
    },
    to: process.env.CONTACT_EMAIL || process.env.ContactEmail || "business@qonevo.in",
    subject: `Makerspace enquiry by ${data.first_name}`,
    html,
  });
}
