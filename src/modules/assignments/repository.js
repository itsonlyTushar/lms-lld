// ASSIGNMENTS REPO INTERFACE
export class IAssignmentRepository {
  async create(assignment) {
    throw new Error("not implemented");
  }
  async findById(id) {
    throw new Error("not implemented");
  }
  async listByCourse(courseId) {
    throw new Error("not implemented");
  }
}
