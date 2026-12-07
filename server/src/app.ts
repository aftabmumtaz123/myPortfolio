import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { env } from "./config/env";
import { isDatabaseConnected } from "./config/database";
import publicRoutes from "./routes/public.routes";
import adminRoutes from "./routes/admin.routes";
import { errorHandler } from "./middleware/error-handler";

const app = express();

// Vercel runs Express behind a reverse proxy and forwards the client IP
// in X-Forwarded-For. Trust the single proxy hop so express-rate-limit
// can safely determine the originating client IP.
app.set("trust proxy", 1);

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

if (env.NODE_ENV !== "test") {
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
}

app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false,
}));

app.get("/api/health", (_req, res) => {
  const databaseConnected = isDatabaseConnected();
  res.status(databaseConnected || !env.MONGODB_URI ? 200 : 503).json({
    success: true,
    message: "DevStak API is running",
    status: databaseConnected ? "ready" : env.MONGODB_URI ? "database_disconnected" : "database_not_configured",
    database: databaseConnected ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/admin", adminRoutes);
app.use("/api", publicRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "The requested resource was not found." });
});

app.use(errorHandler);

export default app;
