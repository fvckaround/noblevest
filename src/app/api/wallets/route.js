import dbConnect from "@/lib/db";
import Wallet from "@/lib/models/Wallet";
import { json, requireUser } from "@/lib/api";

export async function GET() {
  const { error } = await requireUser();
  if (error) return error;
  await dbConnect();
  const wallets = await Wallet.find({ active: true }).sort({ coin: 1 }).lean();
  return json({ wallets });
}
