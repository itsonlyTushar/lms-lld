import { Router } from "express";
import { authenticate, requireRole } from "../../shared/middleware/auth.js";

// COMBINIING MIDDLEWARE WITH ASSIGNMENT MODULE
export function courseAssignmentRoutes(controller) {
  const router = Router({ mergeParams: true });
  router.post("/", authenticate, requireRole("instructor"), controller.create);
  router.get("/", controller.listByCourse);
  return router;
}

export function assignmentRoutes(controller) {
  const router = Router();
  router.get("/:id", controller.getById);
  return router;
}
