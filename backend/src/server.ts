import http from "node:http";
import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";
import { logger } from "./utils/logger.js";

async function start(): Promise<void> {
  await connectDatabase();

  const server = http.createServer(app);
  server.listen(env.port, () => {
    logger.info({ port: env.port }, "DairyFlow API started");
  });

  const shutdown = (signal: string) => {
    logger.info({ signal }, "Shutting down DairyFlow API");
    server.close(() => process.exit(0));
  };

  process.once("SIGTERM", () => shutdown("SIGTERM"));
  process.once("SIGINT", () => shutdown("SIGINT"));
}

void start().catch((error: unknown) => {
  logger.fatal({ error }, "Failed to start DairyFlow API");
  process.exit(1);
});
