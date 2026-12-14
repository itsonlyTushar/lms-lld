import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth.js";

// COMBINING MIDDLEWARE WITH NOTIFICATIONS MODULE
export function notificationRoutes(controller) {
  const router = Router();
  router.get("/", authenticate, controller.listMine);
  return router;
}