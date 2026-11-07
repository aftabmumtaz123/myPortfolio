import type { RequestHandler } from "express";
import { isDatabaseConnected } from "../config/database";

export const requireDatabase: RequestHandler = (_req, res, next) => {
  if (!isDatabaseConnected()) {
    res.status(503).json({
      success: false,
      message: "The database is not connected. Configure MONGODB_URI and restart the API.",
    });
    return;
  }
  next();
};
