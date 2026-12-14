import { inMemoryCache } from "../utils/InMemoryCache.js";
import { env } from "../config/env.js";

// CACHE THE JSON ROUTE THEN RESPONSE IN MEMORY WHEN REQUESTED
export function cacheResponse(ttlMs = env.cacheTtlMs) {
  return (req, res, next) => {
    const key = `route:${req.originalUrl}`;
    const cached = inMemoryCache.get(key);
    if (cached) {
      res.set("X-Cache", "HIT");
      return res.json(cached);
    }

    const originalJson = res.json.bind(res);
    res.json = (body) => {
      inMemoryCache.set(key, body, ttlMs);
      res.set("X-Cache", "MISS");
      return originalJson(body);
    };
    next();
  };
}
