import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { ApiError } from "../utils/api-error";
import { env } from "../config/env";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error && typeof error === "object" && "code" in error) {
    const code = String(error.code);
    if (code === "LIMIT_FILE_SIZE") {
      res.status(413).json({ success: false, message: "Image exceeds the 5 MB upload limit." });
      return;
    }
    if (code.startsWith("LIMIT_")) {
      res.status(400).json({ success: false, message: "The upload contains too many files or an invalid field." });
      return;
    }
  }

  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Please check the submitted information.",
      errors: error.issues.map((issue) => ({ field: issue.path.join("."), message: issue.message })),
    });
    return;
  }

  if (error instanceof ApiError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
      ...(error.details ? { details: error.details } : {}),
    });
    return;
  }

  if (error && typeof error === "object" && "code" in error && error.code === 11000) {
    res.status(409).json({ success: false, message: "A record with this value already exists." });
    return;
  }

  console.error(error);
  res.status(500).json({
    success: false,
    message: "An unexpected server error occurred.",
    ...(env.NODE_ENV === "development" && error instanceof Error ? { debugMessage: error.message } : {}),
  });
};
