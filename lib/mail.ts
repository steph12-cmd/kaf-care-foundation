import nodemailer from "nodemailer";

// Sends one email to EMAIL_TO, using the email settings in .env.local.
// Both the forms and the donation alerts use this.
export async function sendMail({
  subject,
  text,
  replyTo,
}: {
  subject: string;
  text: string;
  replyTo?: string; // if set, pressing Reply in your inbox writes to this address
}) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_TO } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !EMAIL_TO) {
    throw new Error("Email is not set up yet");
  }

  // Connects to your email provider's outgoing mail server (SMTP)
  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // port 465 uses a secure connection, port 587 does not
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: `KAF Website <${SMTP_USER}>`,
    to: EMAIL_TO,
    replyTo,
    subject,
    text,
  });
}