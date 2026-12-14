import { jest } from "@jest/globals";
import { GradingService } from "../../src/modules/grades/grading.service.js";
import { NotificationService } from "../../src/modules/notifications/service.js";
import { FakeSubmissionRepository } from "../fakes/FakeSubmissionRepository.js";
import { FakeAssignmentRepository } from "../fakes/FakeAssignmentRepository.js";
import { FakeCourseRepository } from "../fakes/FakeCourseRepository.js";
import { FakeUserRepository } from "../fakes/FakeUserRepository.js";
import { FakeNotificationRepository } from "../fakes/FakeNotificationRepository.js";
import { Submission } from "../../src/modules/grades/submission.js";
import { Assignment } from "../../src/modules/assignments/assignment.js";
import { Question } from "../../src/modules/assignments/question.js";
import { Course } from "../../src/modules/courses/course.js";

async function buildHarness() {
  const submissions = new FakeSubmissionRepository();
  const assignments = new FakeAssignmentRepository();
  const courses = new FakeCourseRepository();
  const users = new FakeUserRepository();
  const notifications = new FakeNotificationRepository();
  const mailer = { send: jest.fn() };
  const notifier = new NotificationService(notifications, mailer);

  const instructor = await users.create({ id: null, role: "instructor", email: "i@example.com" });
  const student = await users.create({ id: null, role: "student", email: "s@example.com" });
  const course = await courses.create(new Course({ title: "C", instructorId: instructor.id }));
  const assignment = await assignments.create(
    new Assignment({
      courseId: course.id,
      title: "Quiz",
      type: "quiz",
      maxScore: 100,
      questions: [
        new Question({ text: "Q1", correctAnswer: "A", points: 1 }),
        new Question({ text: "Q2", correctAnswer: "B", points: 1 })
      ]
    })
  );
  const submission = await submissions.create(
    new Submission({
      assignmentId: assignment.id,
      studentId: student.id,
      answers: [
        { questionText: "Q1", value: "A" },
        { questionText: "Q2", value: "wrong" }
      ]
    })
  );
  submission.submit({});
  await submissions.update(submission.id, submission);

  const gradingService = new GradingService(submissions, assignments, courses, users, notifier);

  return { gradingService, instructor, student, course, assignment, submission, notifications, mailer };
}

describe("GradingService (integrates Strategy + State + Observer)", () => {
  test("owner instructor can grade a submitted quiz", async () => {
    const { gradingService, instructor, submission, student, notifications } = await buildHarness();

    const graded = await gradingService.grade(instructor, submission.id);

    expect(graded.status).toBe("graded");
    expect(graded.score).toBe(50);
    expect(await notifications.listByRecipient(student.id)).toHaveLength(1);
  });

  test("an instructor who does not own the course is forbidden", async () => {
    const { gradingService, submission } = await buildHarness();
    const outsider = { id: "someone-else", role: "instructor" };

    await expect(gradingService.grade(outsider, submission.id)).rejects.toThrow(/do not own/);
  });
});
