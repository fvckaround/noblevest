import mongoose from "mongoose";

const PlanSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    minAmount: { type: Number, required: true },
    maxAmount: { type: Number, required: true },
    dailyRate: { type: Number, required: true }, // % per day
    durationDays: { type: Number, required: true },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Plan || mongoose.model("Plan", PlanSchema);
