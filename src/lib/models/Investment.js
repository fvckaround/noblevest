import mongoose from "mongoose";

const InvestmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: "Plan" },
    planName: { type: String, required: true },
    amount: { type: Number, required: true },
    dailyRate: { type: Number, required: true },
    durationDays: { type: Number, required: true },
    profit: { type: Number, required: true },
    status: { type: String, enum: ["active", "completed"], default: "active" },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Investment || mongoose.model("Investment", InvestmentSchema);
