import { Resend } from "resend";

const APP = () => process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
// Accepts "support@domain.com", "NobleVest <support@domain.com>", with or without quotes/spaces
const FROM = () => {
  const raw = String(process.env.RESEND_FROM || "").replace(/["']/g, "").trim();
  const m = raw.match(/[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+/);
  return `NobleVest <${m ? m[0] : "onboarding@resend.dev"}>`;
};

export async function sendEmail({ to, subject, html }) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.log(`[email skipped - no RESEND_API_KEY] to=${to} subject=${subject}`);
      return false;
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({ from: FROM(), to, subject, html });
    if (error) {
      console.error("Resend error:", error);
      return false;
    }
    return true;
  } catch (e) {
    console.error("sendEmail failed:", e.message);
    return false;
  }
}

export function layout(title, bodyHtml, cta) {
  const button = cta
    ? `<p style="margin:28px 0 0"><a href="${cta.url.startsWith("http") ? cta.url : APP() + cta.url}" style="background:#2563eb;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 24px;border-radius:10px;display:inline-block">${cta.label}</a></p>`
    : "";
  return `<!doctype html><html><body style="margin:0;background:#f1f5f4;font-family:Segoe UI,Arial,sans-serif;color:#1e293b">
  <div style="max-width:560px;margin:0 auto;padding:32px 16px">
    <div style="background:#0a1b4d;border-radius:16px 16px 0 0;padding:24px 28px">
      <span style="display:inline-block;width:30px;height:30px;line-height:30px;text-align:center;border-radius:8px;background:#2563eb;color:#fff;font-weight:800;font-size:18px;vertical-align:middle;margin-right:8px">N</span><span style="color:#fff;font-size:22px;font-weight:800;letter-spacing:.3px;vertical-align:middle">Noble<span style="color:#60a5fa">Vest</span></span>
    </div>
    <div style="background:#fff;border-radius:0 0 16px 16px;padding:28px;border:1px solid #e2e8f0;border-top:0">
      <h2 style="margin:0 0 14px;font-size:20px;color:#0a1b4d">${title}</h2>
      <div style="font-size:15px;line-height:1.65;color:#334155">${bodyHtml}</div>
      ${button}
    </div>
    <p style="text-align:center;font-size:12px;color:#94a3b8;margin-top:18px">&copy; ${new Date().getFullYear()} NobleVest. All rights reserved.</p>
  </div></body></html>`;
}

const usd = (n) => "$" + Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------- user emails ---------- */
export const sendOtpEmail = (to, name, code, purpose = "verify") =>
  sendEmail({
    to,
    subject: purpose === "reset" ? "Reset your NobleVest password" : "Verify your NobleVest account",
    html: layout(
      purpose === "reset" ? "Password reset code" : "Verify your email",
      `<p>Hi ${name},</p><p>Your one-time code is:</p>
       <p style="font-size:34px;font-weight:800;letter-spacing:8px;color:#1d4ed8;margin:12px 0">${code}</p>
       <p>This code expires in 10 minutes. If you did not request it, you can ignore this email.</p>`
    ),
  });

export const sendWelcomeEmail = (to, name) =>
  sendEmail({
    to,
    subject: "Welcome to NobleVest",
    html: layout("Welcome aboard, " + name + "!", `<p>Your account is verified and ready. Fund your wallet, pick a plan and start growing your portfolio.</p>`, { label: "Go to dashboard", url: "/dashboard" }),
  });

export const sendDepositStatusEmail = (to, name, d, status) =>
  sendEmail({
    to,
    subject: `Deposit ${status}`,
    html: layout(
      `Deposit ${status}`,
      `<p>Hi ${name},</p><p>Your deposit of <b>${usd(d.amount)}</b> (${d.coin}) has been <b>${status}</b>.${status === "approved" ? " Your balance has been credited." : d.note ? ` Reason: ${d.note}` : ""}</p>`,
      { label: "View dashboard", url: "/dashboard" }
    ),
  });

export const sendWithdrawalStatusEmail = (to, name, w, status) =>
  sendEmail({
    to,
    subject: `Withdrawal ${status}`,
    html: layout(
      `Withdrawal ${status}`,
      `<p>Hi ${name},</p><p>Your withdrawal of <b>${usd(w.amount)}</b> (${w.coin}) to <code>${w.address}</code> has been <b>${status}</b>.${status === "rejected" ? " The amount has been returned to your balance." : ""}${w.note ? ` Note: ${w.note}` : ""}</p>`,
      { label: "View dashboard", url: "/dashboard" }
    ),
  });

export const sendKycStatusEmail = (to, name, status, reason) =>
  sendEmail({
    to,
    subject: `KYC ${status}`,
    html: layout(
      `Identity verification ${status}`,
      `<p>Hi ${name},</p><p>Your KYC submission was <b>${status}</b>.${status === "rejected" && reason ? ` Reason: ${reason}. Please resubmit clear photos of your ID.` : ""}</p>`,
      { label: "Open profile", url: "/dashboard/profile" }
    ),
  });

export const sendReferralBonusEmail = (to, name, amount, who) =>
  sendEmail({
    to,
    subject: "You earned a referral bonus",
    html: layout("Referral bonus received", `<p>Hi ${name},</p><p><b>${who}</b>'s first deposit was approved, and <b>${usd(amount)}</b> has been added to your balance.</p>`, { label: "View referrals", url: "/dashboard/referrals" }),
  });

export const sendInvestmentEmail = (to, name, inv) =>
  sendEmail({
    to,
    subject: "Investment started",
    html: layout("Investment started", `<p>Hi ${name},</p><p>Your <b>${inv.planName}</b> investment of <b>${usd(inv.amount)}</b> is active. Expected profit: <b>${usd(inv.profit)}</b> after ${inv.durationDays} days.</p>`, { label: "View investments", url: "/dashboard/invest" }),
  });

export const sendMaturedEmail = (to, name, inv) =>
  sendEmail({
    to,
    subject: "Your investment has matured",
    html: layout("Investment completed", `<p>Hi ${name},</p><p>Your <b>${inv.planName}</b> investment matured. <b>${usd(inv.amount + inv.profit)}</b> (capital + profit) has been added to your balance.</p>`, { label: "View dashboard", url: "/dashboard" }),
  });

export const sendNoticeEmail = (to, name, title, message, cta = { label: "View dashboard", url: "/dashboard" }) =>
  sendEmail({
    to,
    subject: title,
    html: layout(title, `<p>Hi ${name},</p><p>${message}</p>`, cta),
  });

/* ---------- admin alerts ---------- */
export const sendAdminAlert = (subject, bodyHtml, link = "/admin") => {
  const to = process.env.ADMIN_EMAIL;
  if (!to) return Promise.resolve(false);
  return sendEmail({ to, subject: `[NobleVest Admin] ${subject}`, html: layout(subject, bodyHtml, { label: "Open admin panel", url: link }) });
};
