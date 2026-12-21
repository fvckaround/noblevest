import User from "@/lib/models/User";
import { sendNoticeEmail } from "@/lib/email";
import Notification from "@/lib/models/Notification";

export async function createNotification(userId, title, message = "", type = "info") {
  try {
    await Notification.create({ user: userId, title, message, type });
  } catch (e) {
    console.error("notification failed", e.message);
  }
}

// Tell the referrer that someone signed up with their code
export async function notifyReferrerOfSignup(newUser) {
  try {
    if (!newUser?.referredBy) return;
    const referrer = await User.findOne({ referralCode: newUser.referredBy });
    if (!referrer) return;
    const msg = `${newUser.fullName} just signed up with your referral code. You earn a bonus when their first deposit is approved.`;
    await createNotification(referrer._id, "New referral signup", msg, "info");
    await sendNoticeEmail(referrer.email, referrer.fullName, "New referral signup", msg, { label: "View referrals", url: "/dashboard/referrals" });
  } catch (e) {
    console.error("referrer notice failed", e.message);
  }
}
