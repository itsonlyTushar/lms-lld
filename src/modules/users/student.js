import { User } from "./user.js";

// STUDENT DOMAIN MODEL EXTENDS USER WITH ENROLLMENT AND STUDENT PERMISSIONS
export class Student extends User {
  constructor(data) {
    super(data);
    this.enrolledCourseIds = data.enrolledCourseIds || [];
  }

  get role() {
    return "student";
  }

  permissions() {
    return ["course:view", "course:enroll", "submission:create", "submission:view-own"];
  }

  enroll(courseId) {
    if (!this.enrolledCourseIds.includes(courseId)) {
      this.enrolledCourseIds.push(courseId);
    }
  }

  isEnrolledIn(courseId) {
    return this.enrolledCourseIds.includes(courseId);
  }
}
