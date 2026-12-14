import { asyncHandler } from "../../shared/utils/asyncHandler.js";
import { inMemoryCache } from "../../shared/utils/InMemoryCache.js";

export function courseController(courseService, updateCourse) {
  return {
    create: asyncHandler(async (req, res) => {
      const course = await courseService.create(req.user, req.body);
      inMemoryCache.invalidate("route:/api/courses");
      res.status(201).json(course);
    }),

    list: asyncHandler(async (req, res) => {
      const courses = await courseService.list();
      res.json(courses);
    }),

    getById: asyncHandler(async (req, res) => {
      const course = await courseService.getById(req.params.id);
      res.json(course);
    }),

    update: asyncHandler(async (req, res) => {
      const course = await updateCourse(req.user, req.params.id, req.body);
      inMemoryCache.invalidate("route:/api/courses");
      res.json(course);
    }),

    enroll: asyncHandler(async (req, res) => {
      const course = await courseService.enroll(req.user, req.params.id);
      res.json(course);
    }),
  };
}
