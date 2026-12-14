const templates = {
  "grade.posted": ({ assignmentTitle, score, maxScore }) => ({
    title: "Assignment graded",
    message: `"${assignmentTitle}" was graded: ${score}/${maxScore}`,
  }),
  "submission.received": ({ assignmentTitle }) => ({
    title: "Submission received",
    message: `Your submission for "${assignmentTitle}" was received`,
  }),
  "course.enrolled": ({ courseTitle }) => ({
    title: "Enrollment confirmed",
    message: `You are now enrolled in "${courseTitle}"`,
  }),
};

// NOTIFICATION FACTORY FOR BUILDING TYPED TEMPLATE
export class NotificationFactory {
  static create(type, { recipientId, recipientEmail, ...context }) {
    const template = templates[type];
    if (!template) throw new Error(`Unknown notification type: ${type}`);
    const { title, message } = template(context);
    return {
      type,
      recipientId,
      recipientEmail,
      title,
      message,
      createdAt: new Date(),
      read: false,
    };
  }
}
