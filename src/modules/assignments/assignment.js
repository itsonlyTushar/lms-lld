// ASSIGNMENT DOMAIN CORE MODEL
export class Assignment {
  constructor({
    id,
    courseId,
    title,
    type = "quiz",
    instructions = "",
    questions = [],
    maxScore = 100,
    dueAt,
  }) {
    this.id = id;
    this.courseId = courseId;
    this.title = title;
    this.type = type;
    this.instructions = instructions;
    this.questions = questions;
    this.maxScore =
      type === "quiz" && questions.length > 0
        ? questions.reduce((sum, q) => sum + (Number(q.points ?? 1) || 0), 0)
        : maxScore;
    this.dueAt = dueAt ? new Date(dueAt) : null;
  }

  isPastDue(at = new Date()) {
    return Boolean(this.dueAt) && at > this.dueAt;
  }
}
