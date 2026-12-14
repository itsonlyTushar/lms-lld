import { Router } from "express";
import { authenticate, requireRole } from "../../shared/middleware/auth.js";
import { cacheResponse } from "../../shared/middleware/cache.js";

// COMBINING MIDDLEWARE WITH COURSE MODULE
export function courseRoutes(controller) {
  const router = Router();
  router.post("/", authenticate, requireRole("instructor"), controller.create);
  router.get("/", cacheResponse(), controller.list);
  router.get("/:id", controller.getById);
  router.patch("/:id", authenticate, controller.update);
  router.post("/:id/enroll", authenticate, requireRole("student"), controller.enroll);
  return router;
}