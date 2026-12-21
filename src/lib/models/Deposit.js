import mongoose from "mongoose";

const DepositSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    amount: { type: Number, required: true },
    coin: { type: String, required: true },
    network: { type: String, default: "" },
    walletAddress: { type: String, default: "" },
    txHash: { type: String, default: "" },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    note: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.Deposit || mongoose.model("Deposit", DepositSchema);
