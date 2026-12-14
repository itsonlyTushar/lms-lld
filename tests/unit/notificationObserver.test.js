import { jest } from "@jest/globals";
import { NotificationService } from "../../src/modules/notifications/service.js";
import { FakeNotificationRepository } from "../fakes/FakeNotificationRepository.js";

describe("NotificationService (Observer)", () => {
  test("a single event fans out to both the in-app and email channels", async () => {
    const notifications = new FakeNotificationRepository();
    const mailer = { send: jest.fn() };
    const service = new NotificationService(notifications, mailer);

    await service.notifyGradePosted({
      studentId: "s1",
      studentEmail: "s1@example.com",
      assignmentTitle: "Quiz 1",
      score: 8,
      maxScore: 10
    });

    const inApp = await notifications.listByRecipient("s1");
    expect(inApp).toHaveLength(1);
    expect(inApp[0].message).toMatch(/8\/10/);

    expect(mailer.send).toHaveBeenCalledTimes(1);
    expect(mailer.send).toHaveBeenCalledWith("s1@example.com", "Assignment graded", expect.stringContaining("8/10"));
  });

  test("email channel is skipped silently when no recipient email is known", async () => {
    const notifications = new FakeNotificationRepository();
    const mailer = { send: jest.fn() };
    const service = new NotificationService(notifications, mailer);

    await service.notifyEnrollment({ studentId: "s2", courseTitle: "Course X" });

    expect(mailer.send).not.toHaveBeenCalled();
    expect(await notifications.listByRecipient("s2")).toHaveLength(1);
  });
});
