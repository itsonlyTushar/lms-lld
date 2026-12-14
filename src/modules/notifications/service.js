import { NotificationSubject } from "./observers/subject.js";
import { InAppNotifier } from "./observers/inApp.js";
import { EmailNotifier } from "./observers/email.js";
import { NotificationFactory } from "./factory.js";

// NOTIFICATION BUSINESS LOGIC - BUILDS AND DISPATCHES NOTIFICATIONS
export class NotificationService {
  constructor(notifications, mailer) {
    this.subject = new NotificationSubject();
    this.notifications = notifications;
    this.subject.subscribe(new InAppNotifier(notifications));
    this.subject.subscribe(new EmailNotifier(mailer));
  }

  async notifyGradePosted({
    studentId,
    studentEmail,
    assignmentTitle,
    score,
    maxScore,
  }) {
    const notification = NotificationFactory.create("grade.posted", {
      recipientId: studentId,
      recipientEmail: studentEmail,
      assignmentTitle,
      score,
      maxScore,
    });
    await this.subject.notify("grade.posted", notification);
  }

  async notifySubmissionReceived({ studentId, studentEmail, assignmentTitle }) {
    const notification = NotificationFactory.create("submission.received", {
      recipientId: studentId,
      recipientEmail: studentEmail,
      assignmentTitle,
    });
    await this.subject.notify("submission.received", notification);
  }

  async notifyEnrollment({ studentId, studentEmail, courseTitle }) {
    const notification = NotificationFactory.create("course.enrolled", {
      recipientId: studentId,
      recipientEmail: studentEmail,
      courseTitle,
    });
    await this.subject.notify("course.enrolled", notification);
  }

  async listForUser(recipientId) {
    return this.notifications.listByRecipient(recipientId);
  }
}
