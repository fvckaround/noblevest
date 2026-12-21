import dbConnect from "@/lib/db";
import Plan from "@/lib/models/Plan";
import { json } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();
  const plans = await Plan.find({ active: true }).sort({ order: 1, minAmount: 1 }).lean();
  return json({ plans });
}
