// COURSEs DOMAIN MODEL
export class Course {
  constructor({ id, title, description, instructorId, modules = [], enrolledStudentIds = [] }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.instructorId = instructorId;
    this.modules = modules;
    this.enrolledStudentIds = enrolledStudentIds;
  }

  enrollStudent(studentId) {
    const id = String(studentId);
    if (!this.enrolledStudentIds.map(String).includes(id)) {
      this.enrolledStudentIds.push(id);
    }
  }

  isOwnedBy(instructorId) {
    return String(this.instructorId) === String(instructorId);
  }
}