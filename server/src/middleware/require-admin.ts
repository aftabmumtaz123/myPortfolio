import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface AdminRequest extends Request {
  admin?: { id: string; email: string; role: "owner" | "admin" };
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = req.cookies?.devstak_admin;
  if (!token) {
    res.status(401).json({ success: false, message: "Authentication required." });
    return;
  }
  try {
    const payload = jwt.verify(token, env.JWT_SECRET, { issuer: "devstak-api", audience: "devstak-admin" }) as jwt.JwtPayload;
    if (!payload.sub || typeof payload.email !== "string" || !["owner", "admin"].includes(String(payload.role))) {
      res.status(401).json({ success: false, message: "Invalid session." });
      return;
    }
    (req as AdminRequest).admin = { id: payload.sub, email: payload.email, role: payload.role as "owner" | "admin" };
    next();
  } catch {
    res.status(401).json({ success: false, message: "Your session has expired. Please sign in again." });
  }
}
