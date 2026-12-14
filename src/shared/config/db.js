import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "./logger.js";

// MASK CREDENTIALS IN MONGODB CONNECTION URI BEFORE LOGGING
function maskUri(uri) {
  return String(uri).replace(/\/\/([^:/?#@]+):[^@]*@/, "//$1:****@");
}

// SINGLETON MONGODB CONNECTION MANAGER
class Database {
  connected = false;

  async connect(uri = env.mongoUri) {
    if (this.connected) return mongoose.connection;
    await mongoose.connect(uri);
    this.connected = true;
    logger.info(`MongoDB connected: ${maskUri(uri)}`);
    return mongoose.connection;
  }

  async disconnect() {
    if (!this.connected) return;
    await mongoose.disconnect();
    this.connected = false;
  }
}

export const database = new Database();
