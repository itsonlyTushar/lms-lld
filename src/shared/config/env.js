import dotenv from "dotenv";

dotenv.config();

// CENTRALIZE ENVIRONMENT CONFIGURATION WITH DEVELOPMENT DEFAULTS
export const env = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/lms",
  jwtSecret: process.env.JWT_SECRET || "dev-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  cacheTtlMs: Number(process.env.CACHE_TTL_MS || 30000),
};
