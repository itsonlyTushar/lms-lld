import mongoose from "mongoose";

// COURSE AND MODUEL MODEL
const moduleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, default: "" }
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    instructorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    modules: [moduleSchema],
    enrolledStudentIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
  },
  { timestamps: true }
);

export const CourseModel = mongoose.model("Course", courseSchema);
