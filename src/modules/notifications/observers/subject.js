//  OBSERVER PATTERN USED IN SUBJECT FOR BROADCASTING NOTIFICATION EVENTS
export class NotificationSubject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  async notify(event, notification) {
    await Promise.all(
      this.observers.map((observer) => observer.update(event, notification)),
    );
  }
}
