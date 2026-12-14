import { resolveGradingStrategy } from "../../src/modules/grades/strategies/index.js";
import { Assignment } from "../../src/modules/assignments/assignment.js";
import { Question } from "../../src/modules/assignments/question.js";
import { Submission } from "../../src/modules/grades/submission.js";

describe("Grading strategies (Strategy)", () => {
  test("AutoGradingStrategy scores a quiz from answers", () => {
    const assignment = new Assignment({
      type: "quiz",
      maxScore: 10,
      questions: [new Question({ text: "Q1", correctAnswer: "A", points: 5 }), new Question({ text: "Q2", correctAnswer: "B", points: 5 })]
    });
    const submission = new Submission({
      answers: [
        { questionText: "Q1", value: "A" },
        { questionText: "Q2", value: "wrong" }
      ]
    });

    const strategy = resolveGradingStrategy(assignment.type);
    const { score, autoGraded } = strategy.computeScore(assignment, submission);
    expect(score).toBe(5);
    expect(autoGraded).toBe(true);
  });

  test("ManualGradingStrategy scores an essay from provided score", () => {
    const assignment = new Assignment({ type: "essay", maxScore: 100 });
    const submission = new Submission({
      answers: [{ questionText: "Essay", value: "My essay response" }],
    });

    const strategy = resolveGradingStrategy(assignment.type);
    const { score, autoGraded } = strategy.computeScore(assignment, submission, {
      score: 85,
    });
    expect(score).toBe(85);
    expect(autoGraded).toBe(false);
  });

  test("ManualGradingStrategy rejects missing or out-of-range score", () => {
    const assignment = new Assignment({ type: "essay", maxScore: 50 });
    const submission = new Submission({
      answers: [{ questionText: "Essay", value: "My essay response" }],
    });

    const strategy = resolveGradingStrategy("essay");
    expect(() => strategy.computeScore(assignment, submission)).toThrow(
      /Score must be a number/,
    );
    expect(() =>
      strategy.computeScore(assignment, submission, { score: 60 }),
    ).toThrow(/Score must be a number/);
  });

  test("unknown assignment type has no strategy", () => {
    expect(() => resolveGradingStrategy("group-project")).toThrow(/Unknown assignment type/);
  });
});
