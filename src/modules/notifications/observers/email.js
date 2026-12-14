// OBSERVER PATTERN USED HERE TO  SENDING EMAIL NOTIFICATIONS
export class EmailNotifier {
  constructor(mailer) {
    this.mailer = mailer;
  }

  async update(event, notification) {
    if (!notification.recipientEmail) return;
    this.mailer.send(notification.recipientEmail, notification.title, notification.message);
  }
}
