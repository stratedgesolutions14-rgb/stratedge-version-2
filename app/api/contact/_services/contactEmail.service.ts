import type { ContactFormInput } from "@/types/contact.types";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Subject, HTML and plain-text bodies of the email sent for one contact form submission. */
export function buildContactFormEmail(payload: ContactFormInput) {
  const name = escapeHtml(payload.name);
  const email = escapeHtml(payload.email);
  const phone = escapeHtml(payload.phone);
  const subject = escapeHtml(payload.subject);
  const message = escapeHtml(payload.message).replaceAll("\n", "<br />");

  return {
    subject: `New Contact Form: ${payload.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        <h2 style="margin-bottom: 12px;">New Contact Form Submission</h2>
        <p style="margin: 0 0 8px;"><strong>Name:</strong> ${name}</p>
        <p style="margin: 0 0 8px;"><strong>Email:</strong> ${email}</p>
        <p style="margin: 0 0 8px;"><strong>Phone:</strong> ${phone}</p>
        <p style="margin: 0 0 8px;"><strong>Subject:</strong> ${subject}</p>
        <p style="margin: 16px 0 8px;"><strong>Message:</strong></p>
        <p style="margin: 0;">${message}</p>
      </div>
    `,
    text: [
      "New Contact Form Submission",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      `Subject: ${payload.subject}`,
      "",
      "Message:",
      payload.message,
    ].join("\n"),
  };
}
