// Sends email through SMTP. In development the lab's Mailpit catches every
// message (SMTP on port 1025, the inbox on http://localhost:8025).

/**
 * Send one plain-text email.
 * TODO(task 7): create a nodemailer transport once, from SMTP_HOST (default
 *   "localhost") and SMTP_PORT (default 1025), and send { from, to, subject, text }.
 *   Tests replace this whole file with vi.mock("../src/email.ts").
 */
export async function sendEmail(
  to: string,
  subject: string,
  text: string,
): Promise<void> {
  throw new Error("TODO(task 7): write sendEmail");
}
