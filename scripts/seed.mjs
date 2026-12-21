// Seeds default plans, sample wallets and the admin account.
// Usage: npm run seed   (reads .env.local)
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI;
if (!uri) { console.error("MONGODB_URI is missing in .env.local"); process.exit(1); }

await mongoose.connect(uri);
const db = mongoose.connection.db;

const plans = [
  { name: "Starter", description: "Perfect for first-time investors", minAmount: 50, maxAmount: 999, dailyRate: 2.0, durationDays: 7, active: true, order: 1 },
  { name: "Growth", description: "Balanced returns for steady investors", minAmount: 1000, maxAmount: 9999, dailyRate: 3.0, durationDays: 14, active: true, order: 2 },
  { name: "Elite", description: "Maximum returns for serious investors", minAmount: 10000, maxAmount: 100000, dailyRate: 4.2, durationDays: 30, active: true, order: 3 },
];
if ((await db.collection("plans").countDocuments()) === 0) {
  await db.collection("plans").insertMany(plans.map((p) => ({ ...p, createdAt: new Date(), updatedAt: new Date() })));
  console.log("Plans seeded");
} else console.log("Plans already exist - skipped");

if ((await db.collection("wallets").countDocuments()) === 0) {
  await db.collection("wallets").insertMany([
    { coin: "USDT", network: "TRC20", address: "REPLACE_WITH_YOUR_USDT_TRC20_ADDRESS", active: true },
    { coin: "BTC", network: "Bitcoin", address: "REPLACE_WITH_YOUR_BTC_ADDRESS", active: true },
    { coin: "ETH", network: "ERC20", address: "REPLACE_WITH_YOUR_ETH_ADDRESS", active: true },
  ].map((w) => ({ ...w, createdAt: new Date(), updatedAt: new Date() })));
  console.log("Sample wallets seeded - edit the addresses in /admin/wallets");
} else console.log("Wallets already exist - skipped");

const email = (process.env.ADMIN_EMAIL || "").toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (email && password) {
  const passwordHash = await bcrypt.hash(password, 10);
  // reuse the old seeded admin (same referral code) if its email was different before
  const existing = (await db.collection("users").findOne({ email })) || (await db.collection("users").findOne({ referralCode: "NVADMIN" }));
  if (existing) {
    await db.collection("users").updateOne({ _id: existing._id }, { $set: { email, passwordHash, emailVerified: true } });
    console.log("Admin updated: ", email, "(password set from ADMIN_PASSWORD)");
  } else {
    await db.collection("users").insertOne({
      fullName: "Administrator", email, passwordHash, emailVerified: true, balance: 0, totalInvested: 0, totalEarnings: 0,
      totalWithdrawn: 0, referralCode: "NVADMIN", referredBy: "", referralEarnings: 0, kycStatus: "none", suspended: false,
      createdAt: new Date(), updatedAt: new Date(),
    });
    console.log("Admin created:", email);
  }
}
await mongoose.disconnect();
console.log("Done");
