import { GradingStrategy } from "./base.js";

// AUTO GRADING STRATEGY FOR QUIZ SUBMISSION
export class AutoGradingStrategy extends GradingStrategy {
  computeScore(assignment, submission) {
    let earned = 0;
    let total = 0;
    for (const question of assignment.questions) {
      total += question.points;
      const answer = submission.answers.find(
        (ans) => ans.questionText === question.text,
      );
      if (answer && answer.value === question.correctAnswer) {
        earned += question.points;
      }
    }
    const score =
      total === 0 ? 0 : Math.round((earned / total) * assignment.maxScore);
    return { score, autoGraded: true };
  }
}
