import { GradingStrategy } from "./base.js";
import { ApiError } from "../../../shared/utils/ApiError.js";

// MANUAL GRADING STRATEGY FOR ESSAY SUBMISSIONS
export class ManualGradingStrategy extends GradingStrategy {
  computeScore(assignment, _submission, { score } = {}) {
    const numericScore = Number(score);
    if (
      score === undefined ||
      score === null ||
      score === "" ||
      Number.isNaN(numericScore) ||
      numericScore < 0 ||
      numericScore > assignment.maxScore
    ) {
      throw new ApiError(
        400,
        `Score must be a number between 0 and ${assignment.maxScore}`,
      );
    }
    return { score: numericScore, autoGraded: false };
  }
}
