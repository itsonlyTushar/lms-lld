import mongoose from "mongoose";

// ANSWERS AND SUBMISION MODEL
const answerSchema = new mongoose.Schema(
  { questionText: String, value: String },
  { _id: false },
);

const submissionSchema = new mongoose.Schema(
  {
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assignment",
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    answers: [answerSchema],
    score: { type: Number, default: null },
    submittedAt: Date,
    gradedAt: Date,
    status: {
      type: String,
      enum: ["draft", "submitted", "late", "graded"],
      default: "draft",
    },
  },
  { timestamps: true },
);

export const SubmissionModel = mongoose.model("Submission", submissionSchema);
