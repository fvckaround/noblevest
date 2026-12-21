import { json, requireUser, publicUser } from "@/lib/api";
import { settleInvestments } from "@/lib/invest";
import Notification from "@/lib/models/Notification";
import User from "@/lib/models/User";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  await settleInvestments({ user: user._id });
  const fresh = await User.findById(user._id);
  const unread = await Notification.countDocuments({ user: user._id, read: false });
  return json({ user: publicUser(fresh), unread });
}
