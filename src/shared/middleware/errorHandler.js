import { ApiError } from "../utils/ApiError.js";
import { logger } from "../config/logger.js";

export function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  logger.error(err.stack || err.message);
  return res.status(500).json({ error: "Internal server error" });
}
