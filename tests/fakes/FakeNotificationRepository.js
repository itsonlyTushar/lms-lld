export class FakeNotificationRepository {
  #notifications = [];

  async create(notification) {
    const saved = { id: String(this.#notifications.length + 1), ...notification };
    this.#notifications.push(saved);
    return saved;
  }

  async listByRecipient(recipientId) {
    return this.#notifications.filter((n) => String(n.recipientId) === String(recipientId));
  }
}
