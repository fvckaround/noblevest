import Notification from "@/lib/models/Notification";

export async function createNotification(userId, title, message = "", type = "info") {
  try {
    await Notification.create({ user: userId, title, message, type });
  } catch (e) {
    console.error("notification failed", e.message);
  }
}
