import { enquiryToText, validateEnquiry, type EnquiryValues } from "@/lib/enquiry";

/**
 * Validates an enquiry and, when ENQUIRY_WEBHOOK_URL is configured (Formspree, Make,
 * Zapier, a CRM…), forwards it server-side. Without a webhook the client hands the
 * prepared message to WhatsApp or email instead, so no enquiry is ever silently dropped.
 */
export async function POST(request: Request) {
  let values: EnquiryValues;
  try {
    const body = await request.json();
    values = body?.values ?? {};
  } catch {
    return Response.json({ status: "error", message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (values.company) {
    return Response.json({ status: "sent" });
  }

  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0) {
    return Response.json({ status: "invalid", errors }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    return Response.json({ status: "handoff" });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        topic: values.topic,
        intake: values.intake,
        message: values.message,
        summary: enquiryToText(values),
        submittedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return Response.json({ status: "sent" });
  } catch (error) {
    console.error("[enquiry] delivery failed", error);
    return Response.json({ status: "error", message: "We couldn’t send your message just now." }, { status: 502 });
  }
}
