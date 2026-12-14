// OBSERVER PERSISTING IN-APP NOTIFICATIONS
export class InAppNotifier {
  constructor(notifications) {
    this.notifications = notifications;
  }

  async update(event, notification) {
    await this.notifications.create(notification);
  }
}
