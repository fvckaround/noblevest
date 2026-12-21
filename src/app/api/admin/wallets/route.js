import { json, fail, requireAdmin } from "@/lib/api";
import Wallet from "@/lib/models/Wallet";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return json({ wallets: await Wallet.find().sort({ createdAt: -1 }).lean() });
}

export async function POST(req) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { coin, network, address } = await req.json();
  if (!coin?.trim() || !address?.trim()) return fail("Coin and address are required");
  const w = await Wallet.create({ coin: coin.trim().toUpperCase(), network: (network || "").trim(), address: address.trim() });
  return json({ ok: true, wallet: w });
}
