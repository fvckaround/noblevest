import { json, fail } from "@/lib/api";
import { sendAdminAlert, sendEmail, layout } from "@/lib/email";

export async function POST(req) {
  const { name, email, subject, message } = await req.json();
  if (!name || !email || !message) return fail("Name, email and message are required");
  await sendAdminAlert(`Contact form: ${subject || "New message"}`, `<p><b>${name}</b> (${email})</p><p>${String(message).replace(/</g, "&lt;").replace(/\n/g, "<br/>")}</p>`);
  await sendEmail({ to: email, subject: "We received your message", html: layout("Thanks for reaching out", `<p>Hi ${name},</p><p>Our team has received your message and will reply shortly.</p>`) });
  return json({ ok: true });
}
