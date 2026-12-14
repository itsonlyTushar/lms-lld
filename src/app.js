import express from "express";
import cors from "cors";

import { MongoUserRepository } from "./modules/users/repository.mongo.js";
import { MongoCourseRepository } from "./modules/courses/repository.mongo.js";
import { MongoAssignmentRepository } from "./modules/assignments/repository.mongo.js";
import { MongoSubmissionRepository } from "./modules/grades/repository.mongo.js";
import { MongoNotificationRepository } from "./modules/notifications/repository.mongo.js";
import { EmailAdapter } from "./modules/notifications/adapters/email.js";

import { AuthService } from "./modules/users/auth.service.js";
import { UserService } from "./modules/users/service.js";
import { NotificationService } from "./modules/notifications/service.js";
import { CourseService } from "./modules/courses/service.js";
import { AssignmentService } from "./modules/assignments/service.js";
import { SubmissionService } from "./modules/grades/service.js";
import { GradingService } from "./modules/grades/grading.service.js";

import { withRoleCheck } from "./shared/middleware/withRoleCheck.js";

import { authController } from "./modules/users/auth.controller.js";
import { userController } from "./modules/users/controller.js";
import { courseController } from "./modules/courses/controller.js";
import { assignmentController } from "./modules/assignments/controller.js";
import { submissionController } from "./modules/grades/controller.js";
import { notificationController } from "./modules/notifications/controller.js";

import { authRoutes } from "./modules/users/auth.routes.js";
import { userRoutes } from "./modules/users/routes.js";
import { courseRoutes } from "./modules/courses/routes.js";
import {
  courseAssignmentRoutes,
  assignmentRoutes,
} from "./modules/assignments/routes.js";
import {
  assignmentSubmissionRoutes,
  submissionRoutes,
} from "./modules/grades/routes.js";
import { notificationRoutes } from "./modules/notifications/routes.js";

import { errorHandler } from "./shared/middleware/errorHandler.js";

export function createApp(overrides = {}) {
  const users = overrides.userRepository || new MongoUserRepository();

  const courses = overrides.courseRepository || new MongoCourseRepository();

  const assignments =
    overrides.assignmentRepository || new MongoAssignmentRepository();
  const submissions =
    overrides.submissionRepository || new MongoSubmissionRepository();
  const notifications =
    overrides.notificationRepository || new MongoNotificationRepository();

  const mailer = overrides.emailAdapter || new EmailAdapter();

  const authService = new AuthService(users);
  const userService = new UserService(users);
  const notifier = new NotificationService(notifications, mailer);

  const courseService = new CourseService(courses, users, notifier);
  const assignmentService = new AssignmentService(assignments, courses);
  const submissionService = new SubmissionService(
    submissions,
    assignments,
    notifier,
  );
  const gradingService = new GradingService(
    submissions,
    assignments,
    courses,
    users,
    notifier,
  );

  const updateCourse = withRoleCheck(courseService.update.bind(courseService), [
    "instructor",
  ]);

  // WILL SET UP THE EXPRESS APP WITH CORS AND JSON BODY PARSING FOR INCOMING REQUESTS
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.use("/api/auth", authRoutes(authController(authService)));

  app.use("/api/users", userRoutes(userController(userService)));

  app.use(
    "/api/courses",
    courseRoutes(courseController(courseService, updateCourse)),
  );
  app.use(
    "/api/courses/:courseId/assignments",
    courseAssignmentRoutes(assignmentController(assignmentService)),
  );
  app.use(
    "/api/assignments",
    assignmentRoutes(assignmentController(assignmentService)),
  );
  app.use(
    "/api/assignments/:assignmentId/submissions",
    assignmentSubmissionRoutes(
      submissionController(submissionService, gradingService),
    ),
  );
  app.use(
    "/api/submissions",
    submissionRoutes(submissionController(submissionService, gradingService)),
  );
  app.use(
    "/api/notifications",
    notificationRoutes(notificationController(notifier)),
  );

  app.use(errorHandler);

  return app;
}
