import bcrypt from "bcryptjs";
import { connectDatabase, disconnectDatabase } from "../config/database";
import { env } from "../config/env";
import { Admin } from "../models/admin.model";

async function seedAdmin(): Promise<void> {
  if (!env.MONGODB_URI || !env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
    throw new Error("Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in server/.env before creating the admin.");
  }
  if (env.NODE_ENV === "production" && env.JWT_SECRET.startsWith("dev-only")) {
    throw new Error("Set a unique JWT_SECRET before running in production.");
  }
  await connectDatabase();
  const email = env.ADMIN_EMAIL.toLowerCase();
  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin ${email} already exists. No changes made.`);
    return;
  }
  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
  await Admin.create({ email, passwordHash, name: env.ADMIN_NAME, role: "owner" });
  console.log(`Admin account created for ${email}.`);
}

seedAdmin().catch((error) => {
  console.error("Admin seed failed:", error);
  process.exitCode = 1;
}).finally(async () => {
  await disconnectDatabase();
});
