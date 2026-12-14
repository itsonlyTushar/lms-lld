let counter = 0;

export class FakeAssignmentRepository {
  #assignments = new Map();

  async create(assignment) {
    assignment.id = String(++counter);
    this.#assignments.set(assignment.id, assignment);
    return assignment;
  }

  async findById(id) {
    return this.#assignments.get(String(id)) || null;
  }

  async listByCourse(courseId) {
    return [...this.#assignments.values()].filter((a) => String(a.courseId) === String(courseId));
  }
}
