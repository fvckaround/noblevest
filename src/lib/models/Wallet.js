import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema(
  {
    coin: { type: String, required: true },
    network: { type: String, default: "" },
    address: { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Wallet || mongoose.model("Wallet", WalletSchema);
