import { Submission } from "./submission.js";
import { ApiError } from "../../shared/utils/ApiError.js";

// SUBMISSION BUSINESS LOGIC - MANAGES SUBMISSIONS AND NOTIFICATIONS
export class SubmissionService {
  constructor(submissions, assignments, notifier) {
    this.submissions = submissions;
    this.assignments = assignments;
    this.notifier = notifier;
  }

  async create(student, assignmentId, { answers = [] }) {
    const assignment = await this.assignments.findById(assignmentId);
    if (!assignment) throw new ApiError(404, "Assignment not found");

    const submission = new Submission({
      assignmentId,
      studentId: student.id,
      answers,
    });
    submission.submit({ isLate: assignment.isPastDue() });
    const saved = await this.submissions.create(submission);

    await this.notifier.notifySubmissionReceived({
      studentId: student.id,
      studentEmail: student.email,
      assignmentTitle: assignment.title,
    });
    return saved;
  }

  async getById(id) {
    const submission = await this.submissions.findById(id);
    if (!submission) throw new ApiError(404, "Submission not found");
    return submission;
  }

  async listByAssignment(assignmentId) {
    return this.submissions.listByAssignment(assignmentId);
  }

  async listByStudent(studentId) {
    return this.submissions.listByStudent(studentId);
  }
}
