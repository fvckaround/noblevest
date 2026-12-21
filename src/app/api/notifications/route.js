import { json, requireUser } from "@/lib/api";
import Notification from "@/lib/models/Notification";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  const notifications = await Notification.find({ user: user._id }).sort({ createdAt: -1 }).limit(100).lean();
  return json({ notifications });
}

export async function PATCH() {
  const { user, error } = await requireUser();
  if (error) return error;
  await Notification.updateMany({ user: user._id, read: false }, { read: true });
  return json({ ok: true });
}
