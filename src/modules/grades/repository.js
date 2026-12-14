// SUBMISSION REPO INTERFACE
export class ISubmissionRepository {
  async create(submission) { throw new Error("not implemented"); }
  async findById(id) { throw new Error("not implemented"); }
  async listByAssignment(assignmentId) { throw new Error("not implemented"); }
  async listByStudent(studentId) { throw new Error("not implemented"); }
  async update(id, patch) { throw new Error("not implemented"); }
}