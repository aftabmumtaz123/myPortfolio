import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { Admin } from "../models/admin.model";
import { env } from "../config/env";
import { ApiError } from "../utils/api-error";
import type { AdminRequest } from "../middleware/require-admin";

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(200),
});

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production" ? "none" as const : "lax" as const,
  path: "/api/admin",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export async function login(req: Request, res: Response): Promise<void> {
  const input = loginSchema.parse(req.body);
  const admin = await Admin.findOne({ email: input.email.toLowerCase() }).select("+passwordHash");
  if (!admin || !(await bcrypt.compare(input.password, admin.passwordHash))) {
    throw new ApiError(401, "Email or password is incorrect.");
  }
  const token = jwt.sign(
    { email: admin.email, role: admin.role },
    env.JWT_SECRET,
    { subject: admin.id, expiresIn: "7d", issuer: "devstak-api", audience: "devstak-admin" },
  );
  admin.lastLoginAt = new Date();
  await admin.save();
  res.cookie("devstak_admin", token, cookieOptions);
  res.json({ success: true, data: { id: admin.id, name: admin.name, email: admin.email, role: admin.role } });
}

export function logout(_req: Request, res: Response): void {
  res.clearCookie("devstak_admin", { ...cookieOptions, maxAge: undefined });
  res.json({ success: true, message: "Signed out successfully." });
}

export async function me(req: Request, res: Response): Promise<void> {
  const adminId = (req as AdminRequest).admin?.id;
  const admin = await Admin.findById(adminId).select("name email role lastLoginAt");
  if (!admin) throw new ApiError(401, "Admin account no longer exists.");
  res.json({ success: true, data: admin });
}
