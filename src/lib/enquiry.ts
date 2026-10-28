// Shared by the enquiry form (client) and /api/enquiry (server).

export const topics = [
  "Classes & bookings",
  "Private sessions",
  "Teacher training",
  "Villa or corporate booking",
  "Something else",
] as const;

export const TRAINING_TOPIC = "Teacher training";

export const intakeOptions = ["19–26 Nov 2026", "21–28 Jan 2027", "6–13 May 2027", "Not sure yet"];

export type EnquiryValues = Record<string, string>;

export const fieldLabels: Record<string, string> = {
  name: "Name",
  email: "Email",
  topic: "Topic",
  intake: "Preferred intake",
  message: "Message",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(values: EnquiryValues) {
  const v = (key: string) => (values[key] ?? "").trim();
  const errors: Record<string, string> = {};

  if (!v("name")) errors.name = "Please enter your name.";
  else if (v("name").length > 120) errors.name = "That’s a little too long.";

  if (!v("email")) errors.email = "Please enter your email.";
  else if (!EMAIL.test(v("email"))) errors.email = "Please enter a valid email address.";

  if (!(topics as readonly string[]).includes(v("topic"))) errors.topic = "Please choose a topic.";

  if (v("topic") === TRAINING_TOPIC && !intakeOptions.includes(v("intake"))) {
    errors.intake = "Please choose an intake.";
  }

  if (!v("message")) errors.message = "Please add a short message.";
  else if (v("message").length > 3000) errors.message = "That’s a little too long.";

  return errors;
}

/** Plain-text version of an enquiry for WhatsApp / email hand-off and webhooks. */
export function enquiryToText(values: EnquiryValues) {
  const keys = ["name", "email", "topic", ...(values.topic === TRAINING_TOPIC ? ["intake"] : []), "message"];
  const lines = keys.filter((k) => values[k]?.trim()).map((k) => `${fieldLabels[k]}: ${values[k].trim()}`);
  return `Website enquiry\n\n${lines.join("\n")}`;
}
