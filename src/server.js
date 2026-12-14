import { createApp } from "./app.js";
import { database } from "./shared/config/db.js";
import { logger } from "./shared/config/logger.js";
import { env } from "./shared/config/env.js";

async function start() {
  await database.connect();
  const app = createApp();
  app.listen(env.port, () => {
    logger.info(`Server listening on port ${env.port}`);
  });
}

start().catch((err) => {
  logger.error(err.stack || err.message);
  if (err.reason?.servers) {
    for (const [address, description] of err.reason.servers) {
      logger.error(
        `  ${address}: ${description.error?.message ?? description.type}`,
      );
    }
  }
  process.exit(1);
});