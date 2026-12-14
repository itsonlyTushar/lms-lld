import { User } from "./user.js";

// INSTRUCTOR DOMAIN MODEL
export class Instructor extends User {
  constructor(data) {
    super(data);
    this.ownedCourseIds = data.ownedCourseIds || [];
  }

  get role() {
    return "instructor";
  }

  permissions() {
    return [
      "course:view",
      "course:create",
      "course:update-own",
      "assignment:create",
      "submission:grade",
    ];
  }

  owns(courseId) {
    return this.ownedCourseIds.includes(String(courseId));
  }
}
