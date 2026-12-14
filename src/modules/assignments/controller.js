import { asyncHandler } from "../../shared/utils/asyncHandler.js";

export function assignmentController(assignmentService) {
  return {
    create: asyncHandler(async (req, res) => {
      const assignment = await assignmentService.create(
        req.user,
        req.params.courseId,
        req.body,
      );
      res.status(201).json(assignment);
    }),

    listByCourse: asyncHandler(async (req, res) => {
      const assignments = await assignmentService.listByCourse(
        req.params.courseId,
      );
      res.json(assignments);
    }),

    getById: asyncHandler(async (req, res) => {
      const assignment = await assignmentService.getById(req.params.id);
      res.json(assignment);
    }),
  };
}
