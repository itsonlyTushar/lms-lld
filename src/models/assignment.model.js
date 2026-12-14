import mongoose from "mongoose";

// QUESTIONS AND ASSIGMENT MODEL
const questionSchema = new mongoose.Schema(
  { text: String, correctAnswer: String, points: { type: Number, default: 1 } },
  { _id: false },
);

const assignmentSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    title: { type: String, required: true },
    type: { type: String, enum: ["quiz", "essay"], default: "quiz" },
    instructions: { type: String, default: "" },
    questions: [questionSchema],
    maxScore: { type: Number, default: 100 },
    dueAt: Date,
  },
  { timestamps: true },
);

export const AssignmentModel = mongoose.model("Assignment", assignmentSchema);
