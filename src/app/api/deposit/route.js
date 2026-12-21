import { json, fail, requireUser } from "@/lib/api";
import Deposit from "@/lib/models/Deposit";
import Wallet from "@/lib/models/Wallet";
import Transaction from "@/lib/models/Transaction";
import { createNotification } from "@/lib/notify";
import { sendAdminAlert } from "@/lib/email";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  const deposits = await Deposit.find({ user: user._id }).sort({ createdAt: -1 }).limit(50).lean();
  return json({ deposits });
}

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;
  const { amount, walletId, txHash } = await req.json();
  const amt = Number(amount);
  if (!amt || amt < 10) return fail("Minimum deposit is $10");
  const wallet = await Wallet.findOne({ _id: walletId, active: true });
  if (!wallet) return fail("Select a valid payment method");

  const dep = await Deposit.create({
    user: user._id,
    amount: amt,
    coin: wallet.coin,
    network: wallet.network,
    walletAddress: wallet.address,
    txHash: (txHash || "").trim(),
  });
  await Transaction.create({ user: user._id, type: "deposit", amount: amt, status: "pending", description: `Deposit via ${wallet.coin}`, ref: String(dep._id) });
  await createNotification(user._id, "Deposit submitted", `Your $${amt.toFixed(2)} ${wallet.coin} deposit is awaiting confirmation.`, "info");
  sendAdminAlert("New deposit request", `<p><b>${user.fullName}</b> (${user.email}) submitted a deposit of <b>$${amt.toFixed(2)}</b> via ${wallet.coin}.</p>`, "/admin/deposits");
  return json({ ok: true, deposit: dep });
}
