// COURSE MODULE CONSTRUCTOR
export class CourseModule {
  constructor({ title, content = "" }) {
    this.title = title;
    this.content = content;
  }
}