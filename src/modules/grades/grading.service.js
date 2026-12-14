import { resolveGradingStrategy } from "./strategies/index.js";
import { ApiError } from "../../shared/utils/ApiError.js";

// GRADING BUSINESS LOGIC - HANDLES SCORE COMPUTATION
export class GradingService {
  constructor(submissions, assignments, courses, users, notifier) {
    this.submissions = submissions;
    this.assignments = assignments;
    this.courses = courses;
    this.users = users;
    this.notifier = notifier;
  }

  async grade(instructor, submissionId, options = {}) {
    const submission = await this.submissions.findById(submissionId);
    if (!submission) throw new ApiError(404, "Submission not found");

    const assignment = await this.assignments.findById(submission.assignmentId);
    const course = await this.courses.findById(assignment.courseId);
    if (!course.isOwnedBy(instructor.id)) {
      throw new ApiError(403, "You do not own this course");
    }

    const strategy = resolveGradingStrategy(assignment.type);
    const result = strategy.computeScore(assignment, submission, options);

    submission.grade(result.score);
    const saved = await this.submissions.update(submissionId, submission);

    const student = await this.users.findById(submission.studentId);
    await this.notifier.notifyGradePosted({
      studentId: student.id,
      studentEmail: student.email,
      assignmentTitle: assignment.title,
      score: result.score,
      maxScore: assignment.maxScore,
    });

    return saved;
  }
}
