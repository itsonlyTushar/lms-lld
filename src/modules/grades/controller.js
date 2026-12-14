import { asyncHandler } from "../../shared/utils/asyncHandler.js";

// SUBMISSION CONTROLLER - WILL HANDLE HTTP REQUESTS FOR SUBMISSIONS AND GRADING
export function submissionController(submissionService, gradingService) {
  return {
    create: asyncHandler(async (req, res) => {
      const submission = await submissionService.create(
        req.user,
        req.params.assignmentId,
        req.body,
      );
      res.status(201).json(submission);
    }),

    getById: asyncHandler(async (req, res) => {
      const submission = await submissionService.getById(req.params.id);
      res.json(submission);
    }),

    listByAssignment: asyncHandler(async (req, res) => {
      const submissions = await submissionService.listByAssignment(
        req.params.assignmentId,
      );
      res.json(submissions);
    }),

    grade: asyncHandler(async (req, res) => {
      const submission = await gradingService.grade(
        req.user,
        req.params.id,
        req.body || {},
      );
      res.json(submission);
    }),
  };
}
