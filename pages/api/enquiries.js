/**
 * POST /enquiries (rewritten here in next.config.mjs). The contact forms post
 * multipart FormData via axios; JSON and urlencoded bodies are accepted too.
 */
import { THANKYOU_COOKIE, validate, saveEnquiry, sendEnquiryMail } from "@/lib/enquiries";

// We parse the body ourselves so multipart/form-data works.
export const config = { api: { bodyParser: false } };

const MAX_BODY = 1024 * 1024;

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw Object.assign(new Error("Payload too large"), { status: 413 });
    chunks.push(chunk);
  }
  const buf = Buffer.concat(chunks);
  const type = req.headers["content-type"] || "";
  if (type.includes("application/json")) return JSON.parse(buf.toString("utf8") || "{}");
  if (type.includes("multipart/form-data") || type.includes("application/x-www-form-urlencoded")) {
    const form = await new Response(buf, { headers: { "content-type": type } }).formData();
    const out = {};
    for (const [k, v] of form.entries()) if (typeof v === "string") out[k] = v;
    return out;
  }
  return {};
}

/** Replaces Laravel's CSRF protection: only accept posts from our own pages. */
function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin form posts from older browsers may omit it
  try {
    const host = req.headers["x-forwarded-host"] || req.headers.host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }
  if (!isSameOrigin(req)) {
    return res.status(419).json({ success: false, message: "CSRF token mismatch." });
  }

  let input;
  try {
    input = await readBody(req);
  } catch (e) {
    return res
      .status(e.status || 400)
      .json({ success: false, message: e.status ? e.message : "Invalid request body" });
  }

  const { data, errors } = validate(input);
  if (errors) {
    return res.status(422).json({ success: false, message: "Validation error", errors });
  }

  try {
    await saveEnquiry(data);
  } catch (e) {
    console.error("enquiries: failed to store enquiry", e);
    return res
      .status(500)
      .json({ success: false, message: "Something went wrong while saving, please try again!" });
  }

  try {
    await sendEnquiryMail(data);
  } catch (e) {
    console.error("enquiries: failed to send enquiry email:", e.message);
  }

  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${THANKYOU_COOKIE}=1; Path=/; Max-Age=${120 * 60}; HttpOnly; SameSite=Lax${secure}`,
  );
  return res.status(200).json({ success: true, message: "Enquiry submitted successfully!" });
}
