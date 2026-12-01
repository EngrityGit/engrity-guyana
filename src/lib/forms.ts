/** Shared form definitions — used by the client form UI AND the server validator so they can never drift apart. */
export type FieldType = "text" | "email" | "tel" | "textarea" | "select" | "date" | "number" | "file" | "checkbox";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  help?: string;
  half?: boolean;
  autoComplete?: string;
  maxLength?: number;
  min?: number;
};

export type FormKind = "contact" | "inspection" | "consultation" | "staffing" | "training" | "careers";

export type FormDef = { title: string; subject: string; submitLabel: string; successTitle: string; successBody: string; fields: Field[] };

export const serviceOptions = [
  "Inspection & Testing",
  "Compliance Verification",
  "Technical Training",
  "Skilled Staffing",
  "Careers / Talent network",
  "Business partnership",
  "Other",
];

export const contactTopics = [
  "Request an inspection quotation",
  "Discuss a government or infrastructure project",
  "Arrange independent compliance verification",
  "Request corporate technical training",
  "Hire qualified technical personnel",
  "Explore career opportunities",
  "Discuss business partnerships",
];

export const inspectionTypes = [
  "Welding, piping & pipeline inspection",
  "Pressure vessel & storage tank inspection",
  "Non-destructive testing (NDT)",
  "Protective coating & corrosion inspection",
  "Hydrostatic / pressure testing inspection",
  "Vendor, third-party or in-service inspection",
  "Structural steel fabrication & erection",
  "Civil, concrete & material testing coordination",
  "Mechanical, electrical & instrumentation",
  "QA/QC support, resident inspectors & ITPs",
  "Quality audit / surveillance",
  "Not sure — please advise",
];

export const courses = [
  "Quality control & welding inspection fundamentals",
  "Non-destructive testing awareness",
  "Civil, structural, piping & mechanical inspection",
  "Engineering drawing interpretation",
  "Construction quality management & supervision",
  "Inspection and Test Plan development",
  "Technical documentation, reporting & turnover",
  "Industrial safety awareness",
  "Custom corporate programme",
];

export const disciplines = [
  "Engineering (mechanical / civil / electrical)",
  "QA/QC & inspection",
  "NDT / coating inspection",
  "Welding / pipefitting / steel fitting",
  "Electrical / instrumentation",
  "Mechanical / millwright / rigging",
  "HSE",
  "Construction supervision",
  "Project administration / planning / document control",
  "Recent graduate",
  "Other",
];

const person = (extra: Partial<Field> = {}): Field[] => [
  { name: "name", label: "Full name", type: "text", required: true, half: true, autoComplete: "name", maxLength: 120, ...extra },
  { name: "company", label: "Company / organisation", type: "text", half: true, autoComplete: "organization", maxLength: 160 },
  { name: "email", label: "Email address", type: "email", required: true, half: true, autoComplete: "email", maxLength: 200 },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", half: true, autoComplete: "tel", maxLength: 40 },
];

export const forms: Record<FormKind, FormDef> = {
  contact: {
    title: "Service inquiry",
    subject: "New service inquiry",
    submitLabel: "Send inquiry",
    successTitle: "Thank you — your inquiry has been sent.",
    successBody: "A member of the Engrity Guyana team will review your message and respond as soon as possible.",
    fields: [
      ...person(),
      { name: "service", label: "How can we help?", type: "select", required: true, options: contactTopics, half: true },
      { name: "location", label: "Project location", type: "text", half: true, placeholder: "e.g. Georgetown, Linden, Essequibo", maxLength: 160 },
      { name: "message", label: "Tell us about your requirements", type: "textarea", required: true, maxLength: 3000 },
    ],
  },
  inspection: {
    title: "Book an inspection",
    subject: "Inspection booking request",
    submitLabel: "Request inspection",
    successTitle: "Inspection request received.",
    successBody: "Our team will review the scope and contact you to confirm details, availability and next steps.",
    fields: [
      ...person(),
      { name: "inspectionType", label: "Type of inspection", type: "select", required: true, options: inspectionTypes },
      { name: "location", label: "Site / project location", type: "text", required: true, half: true, maxLength: 200 },
      { name: "preferredDate", label: "Preferred start date", type: "date", half: true },
      { name: "urgency", label: "Urgency", type: "select", half: true, options: ["Planned (2+ weeks)", "Soon (within 2 weeks)", "Urgent (within days)"] },
      { name: "standards", label: "Applicable codes / standards", type: "text", half: true, placeholder: "e.g. ASME B31.3, API 650, AWS D1.1", maxLength: 200 },
      { name: "message", label: "Scope of work & notes", type: "textarea", required: true, maxLength: 3000, help: "Include quantities, documents available (drawings, ITPs, specs) and any access requirements." },
    ],
  },
  consultation: {
    title: "Book a consultation",
    subject: "Consultation booking request",
    submitLabel: "Request consultation",
    successTitle: "Consultation request received.",
    successBody: "We will contact you to confirm a time that suits you.",
    fields: [
      ...person(),
      { name: "topic", label: "What would you like to discuss?", type: "select", required: true, options: contactTopics },
      { name: "preferredDate", label: "Preferred date", type: "date", half: true, required: true },
      { name: "preferredTime", label: "Preferred time (Guyana time, GMT−4)", type: "select", half: true, required: true, options: ["Morning (8:00–12:00)", "Afternoon (12:00–17:00)", "Flexible"] },
      { name: "format", label: "Meeting format", type: "select", half: true, required: true, options: ["Video call", "Phone call", "In person (if available)"] },
      { name: "message", label: "Anything we should prepare for?", type: "textarea", maxLength: 3000 },
    ],
  },
  staffing: {
    title: "Skilled personnel request",
    subject: "Staffing request",
    submitLabel: "Request skilled personnel",
    successTitle: "Staffing request received.",
    successBody: "Our team will review the requirements and respond with next steps.",
    fields: [
      ...person(),
      { name: "role", label: "Role / trade required", type: "text", required: true, half: true, maxLength: 160 },
      { name: "headcount", label: "Number of personnel", type: "number", required: true, half: true, min: 1 },
      { name: "qualifications", label: "Required qualifications / certifications", type: "text", half: true, maxLength: 300 },
      { name: "location", label: "Work location", type: "text", half: true, maxLength: 200 },
      { name: "duration", label: "Duration", type: "select", half: true, options: ["Short-term / temporary", "Long-term contract", "Permanent recruitment", "Shutdown / turnaround"] },
      { name: "startDate", label: "Expected start date", type: "date", half: true },
      { name: "message", label: "Additional requirements", type: "textarea", maxLength: 3000 },
    ],
  },
  training: {
    title: "Training inquiry",
    subject: "Training inquiry",
    submitLabel: "Send training inquiry",
    successTitle: "Training inquiry received.",
    successBody: "Our team will contact you with programme details and availability.",
    fields: [
      ...person(),
      { name: "course", label: "Course of interest", type: "select", required: true, options: courses },
      { name: "participants", label: "Number of participants", type: "number", required: true, half: true, min: 1 },
      { name: "preferredDate", label: "Preferred date", type: "date", half: true },
      { name: "message", label: "Anything else we should know?", type: "textarea", maxLength: 3000 },
    ],
  },
  careers: {
    title: "Talent network registration",
    subject: "Talent network registration",
    submitLabel: "Register my profile",
    successTitle: "Your profile has been submitted.",
    successBody: "Thank you for registering. We will consider your profile for suitable future opportunities. Registration does not guarantee employment.",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, half: true, autoComplete: "name", maxLength: 120 },
      { name: "email", label: "Email address", type: "email", required: true, half: true, autoComplete: "email", maxLength: 200 },
      { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true, autoComplete: "tel", maxLength: 40 },
      { name: "location", label: "Current location", type: "text", half: true, maxLength: 160 },
      { name: "discipline", label: "Trade or discipline", type: "select", required: true, options: disciplines, half: true },
      { name: "experience", label: "Years of experience", type: "select", required: true, half: true, options: ["Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"] },
      { name: "qualifications", label: "Qualifications & certifications", type: "textarea", maxLength: 1500, help: "e.g. degrees, trade tickets, NDT / welding / coating certifications." },
      { name: "resume", label: "Resume (PDF, DOC or DOCX, max 5 MB)", type: "file", required: true },
      { name: "consent", label: "I consent to Engrity Guyana storing and processing my personal information to consider me for opportunities, as described in the Privacy Policy.", type: "checkbox", required: true },
    ],
  },
};

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
