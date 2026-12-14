import mongoose from "mongoose";

// NOTIFICATION MODEL
const notificationSchema = new mongoose.Schema(
  {
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, required: true },
    title: String,
    message: String,
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const NotificationModel = mongoose.model("Notification", notificationSchema);
