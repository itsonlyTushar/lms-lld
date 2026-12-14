const VALID_STATUSES = ["draft", "submitted", "late", "graded"];

// SUBMISSION DOMAIN CORE MODEL
export class Submission {
  constructor({
    id,
    assignmentId,
    studentId,
    answers = [],
    score = null,
    submittedAt = null,
    gradedAt = null,
    status = "draft",
  }) {
    if (!VALID_STATUSES.includes(status)) {
      throw new Error(`Unknown submission status: ${status}`);
    }
    this.id = id;
    this.assignmentId = assignmentId;
    this.studentId = studentId;
    this.answers = answers;
    this.score = score;
    this.submittedAt = submittedAt;
    this.gradedAt = gradedAt;
    this.status = status;
  }

  // A submission may only be handed in while it is still a draft.
  submit({ isLate = false } = {}) {
    if (this.status !== "draft") {
      throw new Error(`Cannot submit from state "${this.status}"`);
    }
    this.submittedAt = new Date();
    this.status = isLate ? "late" : "submitted";
  }

  // Only work that has actually been handed in can be graded, and only once.
  grade(score) {
    if (this.status !== "submitted" && this.status !== "late") {
      throw new Error(`Cannot grade from state "${this.status}"`);
    }
    this.score = score;
    this.gradedAt = new Date();
    this.status = "graded";
  }

  toJSON() {
    return {
      id: this.id,
      assignmentId: this.assignmentId,
      studentId: this.studentId,
      answers: this.answers,
      score: this.score,
      submittedAt: this.submittedAt,
      gradedAt: this.gradedAt,
      status: this.status,
    };
  }
}
