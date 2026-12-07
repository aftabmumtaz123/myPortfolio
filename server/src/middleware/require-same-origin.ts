import type { RequestHandler } from "express";
import { env } from "../config/env";
import { ApiError } from "../utils/api-error";

/** Defense-in-depth for cookie-authenticated browser mutations. */
export const requireSameOrigin: RequestHandler = (req, _res, next) => {
  const origin = req.get("origin");
  if (origin && origin !== env.CLIENT_URL) {
    next(new ApiError(403, "Cross-origin admin requests are not allowed."));
    return;
  }
  next();
};
