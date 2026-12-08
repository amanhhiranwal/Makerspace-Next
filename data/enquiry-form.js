/**
 * The 3-step enquiry form (components/forms/EnquiryForm.jsx), used in the
 * "Let's Build Your Space" modal on every page and on the contact page.
 * Field names must match the validation in lib/enquiries.js.
 *
 * A step is a list of blocks: `{ fields: [...] }` is a row of text fields
 * (`half` = two per row on desktop), `{ dropdown }` is a custom select.
 */
export const enquirySteps = [
  {
    label: "Personal Info",
    blocks: [
      {
        fields: [
          { name: "first_name", label: "First Name", placeholder: "Type  Name ", required: true, half: true },
          { name: "last_name", label: "Last Name", placeholder: "Type Name", required: true, half: true },
        ],
      },
      {
        fields: [
          {
            name: "email",
            type: "email",
            label: "Email Address",
            placeholder: "Type Your Mail here",
            required: true,
            half: true,
          },
          { name: "phone", label: "Phone Number", placeholder: "Type Here", required: true, half: true },
        ],
      },
      { fields: [{ name: "role", label: "Your Role", placeholder: "Type Your Role", required: true }] },
    ],
  },
  {
    label: "Organization Info",
    blocks: [
      {
        fields: [
          {
            name: "institution",
            label: "Institution / Organization Name",
            placeholder: "Type Your institution",
            required: true,
          },
        ],
      },
      {
        dropdown: {
          name: "type",
          label: "Type",
          options: [
            { value: "makerspace", label: "School" },
            { value: "mastersx", label: "College" },
            { value: "mastersplus", label: "University" },
            { value: "community", label: "Incubators" },
            { value: "other", label: "Other" },
          ],
        },
      },
      {
        fields: [
          { name: "location", label: "Location", placeholder: "Type here", required: true, half: true },
          {
            name: "students",
            label: "Number of Students",
            placeholder: "Type Here",
            required: true,
            half: true,
          },
        ],
      },
    ],
  },
  {
    label: "Solution Info",
    blocks: [
      {
        dropdown: {
          name: "solution_interest",
          label: "Solutions you are interested in",
          options: [
            { value: "makerspace", label: "Makerspace Masters (For Schools)" },
            { value: "mastersx", label: "Masters X (For Colleges & Institutions)" },
            { value: "mastersplus", label: "Masters + (For Partners & Franchisees)" },
            { value: "community", label: "Masters Community (For Educators & Learners)" },
            { value: "other", label: "Other" },
          ],
        },
      },
      {
        dropdown: {
          name: "implementation_time",
          label: "Time To Implement",
          options: ["Immediately", "3-6 Months", "6-12 Months", "Just Exploring"].map((v) => ({
            value: v,
            label: v,
          })),
        },
      },
      {
        fields: [
          {
            name: "comment",
            label: "Additional Comment / Requirements",
            placeholder: "Type Your Comments (Optional)",
          },
        ],
      },
    ],
  },
];
