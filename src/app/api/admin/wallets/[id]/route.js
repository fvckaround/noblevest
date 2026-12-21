import { json, requireAdmin } from "@/lib/api";
import Wallet from "@/lib/models/Wallet";

export async function PATCH(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const b = await req.json();
  const update = {};
  for (const k of ["coin", "network", "address", "active"]) if (b[k] !== undefined) update[k] = b[k];
  await Wallet.findByIdAndUpdate(id, update);
  return json({ ok: true });
}

export async function DELETE(_req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  await Wallet.findByIdAndDelete(id);
  return json({ ok: true });
}
