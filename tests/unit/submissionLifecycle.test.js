import { Submission } from "../../src/modules/grades/submission.js";

describe("Submission lifecycle", () => {
  test("starts in draft", () => {
    const submission = new Submission({});
    expect(submission.status).toBe("draft");
  });

  test("submit() before due date moves to submitted", () => {
    const submission = new Submission({});
    submission.submit({ isLate: false });
    expect(submission.status).toBe("submitted");
    expect(submission.submittedAt).toBeInstanceOf(Date);
  });

  test("submit() after due date moves to late", () => {
    const submission = new Submission({});
    submission.submit({ isLate: true });
    expect(submission.status).toBe("late");
  });

  test("grade() from submitted moves to graded and records score", () => {
    const submission = new Submission({});
    submission.submit({ isLate: false });
    submission.grade(92);
    expect(submission.status).toBe("graded");
    expect(submission.score).toBe(92);
  });

  test("grade() from late is allowed", () => {
    const submission = new Submission({});
    submission.submit({ isLate: true });
    submission.grade(70);
    expect(submission.status).toBe("graded");
    expect(submission.score).toBe(70);
  });

  test("grade() from draft is illegal", () => {
    const submission = new Submission({});
    expect(() => submission.grade(50)).toThrow(/Cannot grade from state "draft"/);
  });

  test("submit() again after grading is illegal", () => {
    const submission = new Submission({});
    submission.submit({});
    submission.grade(10);
    expect(() => submission.submit({})).toThrow(/Cannot submit from state "graded"/);
  });

  test("grade() twice is illegal", () => {
    const submission = new Submission({});
    submission.submit({});
    submission.grade(10);
    expect(() => submission.grade(5)).toThrow(/Cannot grade from state "graded"/);
  });

  test("rejects an unknown status", () => {
    expect(() => new Submission({ status: "pending" })).toThrow(/Unknown submission status/);
  });
});
