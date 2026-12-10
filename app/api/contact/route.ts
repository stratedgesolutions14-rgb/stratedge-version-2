import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { buildContactFormEmail } from "@/app/api/contact/_services/contactEmail.service";
import { contactFormSchema } from "@/lib/contactForm.schema";

/*
 * The only server route in the site (an agreed exception to the static-only rule):
 * the contact form posts here and the message is emailed through Resend, as on the live site.
 * Needs RESEND_API_KEY, RESEND_FROM_EMAIL and CONTACT_TO_EMAIL (falls back to RESEND_FROM_EMAIL).
 */

const devFromEmail = "onboarding@resend.dev";
const NOT_CONFIGURED = "Email service is not configured. Set RESEND_API_KEY, RESEND_FROM_EMAIL and CONTACT_TO_EMAIL.";
const SEND_FAILED = "Failed to send your message. Please try again.";

export async function POST(request: NextRequest) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Read per request: on Cloudflare Workers the secrets are only set once a request arrives.
  const resendApiKey = process.env.RESEND_API_KEY;
  const resendFromEmail = process.env.RESEND_FROM_EMAIL;
  const contactToEmail = process.env.CONTACT_TO_EMAIL ?? resendFromEmail;
  const fromEmail = process.env.NODE_ENV === "development" ? devFromEmail : resendFromEmail;
  const resend = resendApiKey ? new Resend(resendApiKey) : null;
  if (!resend || !contactToEmail || !fromEmail) {
    return NextResponse.json({ error: NOT_CONFIGURED }, { status: 500 });
  }

  const payload = parsed.data;
  const content = buildContactFormEmail(payload);

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [contactToEmail],
      replyTo: payload.email,
      subject: content.subject,
      html: content.html,
      text: content.text,
    });
    if (error) {
      console.error("Contact email send failed", error);
      return NextResponse.json({ error: error.message || SEND_FAILED }, { status: 502 });
    }
    if (!data?.id) {
      return NextResponse.json({ error: "Email provider did not confirm delivery request." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact email send failed", error);
    return NextResponse.json({ error: SEND_FAILED }, { status: 502 });
  }
}
