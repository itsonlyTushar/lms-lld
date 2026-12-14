// GRADING STRATEGY INTERFACE
export class GradingStrategy {
  computeScore(assignment, submission) {
    throw new Error("computeScore() must be implemented by subclass");
  }
}
