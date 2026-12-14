let counter = 0;

export class FakeSubmissionRepository {
  #submissions = new Map();

  async create(submission) {
    submission.id = String(++counter);
    this.#submissions.set(submission.id, submission);
    return submission;
  }

  async findById(id) {
    return this.#submissions.get(String(id)) || null;
  }

  async listByAssignment(assignmentId) {
    return [...this.#submissions.values()].filter((s) => String(s.assignmentId) === String(assignmentId));
  }

  async listByStudent(studentId) {
    return [...this.#submissions.values()].filter((s) => String(s.studentId) === String(studentId));
  }

  async update(id, submission) {
    this.#submissions.set(String(id), submission);
    return submission;
  }
}
