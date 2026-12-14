function stamp(level, msg) {
  console.log(`[${new Date().toISOString()}] [${level}] ${msg}`);
}

// SHARED APPLICATION LOGGER EXPOSING INFO, WARN, AND ERROR LEVEL HELPERS
export const logger = {
  info: (msg) => stamp("INFO", msg),
  warn: (msg) => stamp("WARN", msg),
  error: (msg) => stamp("ERROR", msg),
};
