import { CourseBuilder } from "./builder.js";
import { ApiError } from "../../shared/utils/ApiError.js";

// COURSE BUSINESS LOGIC - MANAGES COURSES, ENROLLMENT, NOTIFICATIONS
export class CourseService {
  constructor(courses, users, notifier) {
    this.courses = courses;
    this.users = users;
    this.notifier = notifier;
  }

  async create(instructor, { title, description, modules = [] }) {
    const builder = new CourseBuilder()
      .withTitle(title)
      .withInstructor(instructor.id);
    if (description) builder.withDescription(description);
    for (const module of modules) {
      builder.addModule(module.title, module.content);
    }

    const course = await this.courses.create(builder.build());
    await this.users.update(instructor.id, {
      $addToSet: { ownedCourseIds: course.id },
    });
    return course;
  }

  async list() {
    return this.courses.list();
  }

  async getById(id) {
    const course = await this.courses.findById(id);
    if (!course) throw new ApiError(404, "Course not found");
    return course;
  }

  async update(instructor, courseId, patch) {
    const course = await this.getById(courseId);
    if (!course.isOwnedBy(instructor.id)) {
      throw new ApiError(403, "You do not own this course");
    }
    return this.courses.update(courseId, patch);
  }

  async enroll(student, courseId) {
    const course = await this.getById(courseId);
    await this.courses.update(courseId, {
      $addToSet: { enrolledStudentIds: student.id },
    });
    await this.users.update(student.id, {
      $addToSet: { enrolledCourseIds: courseId },
    });
    await this.notifier.notifyEnrollment({
      studentId: student.id,
      studentEmail: student.email,
      courseTitle: course.title,
    });
    return course;
  }
}
