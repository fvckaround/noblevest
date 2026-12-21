import { json, fail, requireAdmin } from "@/lib/api";
import Plan from "@/lib/models/Plan";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return json({ plans: await Plan.find().sort({ order: 1, minAmount: 1 }).lean() });
}

export async function POST(req) {
  const { error } = await requireAdmin();
  if (error) return error;
  const b = await req.json();
  const p = { name: b.name?.trim(), description: b.description || "", minAmount: Number(b.minAmount), maxAmount: Number(b.maxAmount), dailyRate: Number(b.dailyRate), durationDays: Number(b.durationDays), order: Number(b.order || 0), active: b.active !== false };
  if (!p.name || !p.minAmount || !p.maxAmount || !p.dailyRate || !p.durationDays) return fail("All plan fields are required");
  if (p.maxAmount < p.minAmount) return fail("Max amount must be greater than min amount");
  return json({ ok: true, plan: await Plan.create(p) });
}
