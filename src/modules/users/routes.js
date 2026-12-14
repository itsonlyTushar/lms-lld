import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth.js";

// FETCH USER DETAILS ROUTES CONFIG
export function userRoutes(controller) {
  const router = Router();
  router.get("/me", authenticate, controller.me);
  return router;
}
