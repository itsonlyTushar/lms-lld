import { Router } from "express";
import { authenticate, requireRole } from "../../shared/middleware/auth.js";

// COMBINING MIDDLEWARE WITH GRADES MODULE
export function assignmentSubmissionRoutes(controller) {
  const router = Router({ mergeParams: true });
  router.post("/", authenticate, requireRole("student"), controller.create);
  router.get("/", authenticate, requireRole("instructor"), controller.listByAssignment);
  return router;
}

export function submissionRoutes(controller) {
  const router = Router();
  router.get("/:id", authenticate, controller.getById);
  router.patch("/:id/grade", authenticate, requireRole("instructor"), controller.grade);
  return router;
}
