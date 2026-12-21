import { json, requireAdmin } from "@/lib/api";
import Plan from "@/lib/models/Plan";

export async function PATCH(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const b = await req.json();
  const update = {};
  for (const k of ["name", "description", "active"]) if (b[k] !== undefined) update[k] = b[k];
  for (const k of ["minAmount", "maxAmount", "dailyRate", "durationDays", "order"]) if (b[k] !== undefined) update[k] = Number(b[k]);
  await Plan.findByIdAndUpdate(id, update);
  return json({ ok: true });
}

export async function DELETE(_req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  await Plan.findByIdAndDelete(id);
  return json({ ok: true });
}
