import { INotificationRepository } from "./repository.js";
import { NotificationModel } from "../../models/notification.model.js";

// CONVERT MONGOOSE DOC FROM MONGODB INTO PUBLIC OBJECT
function toPublic(doc) {
  return {
    id: doc._id.toString(),
    recipientId: doc.recipientId.toString(),
    type: doc.type,
    title: doc.title,
    message: doc.message,
    read: doc.read,
    createdAt: doc.createdAt
  };
}

export class MongoNotificationRepository extends INotificationRepository {
  async create(notification) {
    const doc = await NotificationModel.create(notification);
    return toPublic(doc);
  }

  async listByRecipient(recipientId) {
    const docs = await NotificationModel.find({ recipientId }).sort({ createdAt: -1 });
    return docs.map(toPublic);
  }
}