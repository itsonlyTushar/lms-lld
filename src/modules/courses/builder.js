import { Course } from "./course.js";
import { CourseModule } from "./module.js";

// COURSE BUILDER
export class CourseBuilder {
  constructor() {
    this.title = null;
    this.description = "";
    this.instructorId = null;
    this.modules = [];
  }

  withTitle(title) {
    this.title = title;
    return this;
  }

  withDescription(description) {
    this.description = description;
    return this;
  }

  withInstructor(instructorId) {
    this.instructorId = instructorId;
    return this;
  }

  addModule(title, content = "") {
    this.modules.push(new CourseModule({ title, content }));
    return this;
  }

  build() {
    if (!this.title) throw new Error("Course requires a title");
    if (!this.instructorId) throw new Error("Course requires an instructorId");
    return new Course({
      title: this.title,
      description: this.description,
      instructorId: this.instructorId,
      modules: this.modules,
    });
  }
}
