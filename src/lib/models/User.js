import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    country: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    emailVerified: { type: Boolean, default: false },
    otpCode: { type: String, default: "" },
    otpExpires: { type: Date },
    balance: { type: Number, default: 0 },
    totalInvested: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    totalWithdrawn: { type: Number, default: 0 },
    referralCode: { type: String, unique: true, sparse: true },
    referredBy: { type: String, default: "" },
    referralEarnings: { type: Number, default: 0 },
    kycStatus: { type: String, enum: ["none", "pending", "approved", "rejected"], default: "none" },
    kycDocType: { type: String, default: "" },
    kycFront: { type: String, default: "" },
    kycBack: { type: String, default: "" },
    kycRejectedReason: { type: String, default: "" },
    suspended: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
