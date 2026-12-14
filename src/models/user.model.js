import mongoose from "mongoose";

// USER DEDICATED MODEL 
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["student", "instructor"], required: true },
    enrolledCourseIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    ownedCourseIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }]
  },
  { timestamps: true }
);

export const UserModel = mongoose.model("User", userSchema);
