import { json, requireAdmin, adminEmail } from "@/lib/api";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return json({ email: adminEmail(), referralPercent: 5, appUrl: process.env.NEXT_PUBLIC_APP_URL || "" });
}
