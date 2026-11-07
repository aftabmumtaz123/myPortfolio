import app from "./app";
import { env } from "./config/env";
import { connectDatabase, disconnectDatabase } from "./config/database";

async function startServer(): Promise<void> {
  try {
    if (env.NODE_ENV === "production" && env.JWT_SECRET.startsWith("dev-only")) {
      throw new Error("Set a unique JWT_SECRET before starting the API in production.");
    }
    await connectDatabase();
    const server = app.listen(env.PORT, () => {
      console.log(`DevStak API listening on http://localhost:${env.PORT}`);
    });

    const shutdown = (signal: string) => {
      console.log(`${signal} received. Closing DevStak API...`);
      server.close(() => {
        void disconnectDatabase().finally(() => process.exit(0));
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Failed to start DevStak API:", error);
    process.exit(1);
  }
}

void startServer();
