import { ISubmissionRepository } from "./repository.js";
import { SubmissionModel } from "../../models/submission.model.js";
import { Submission } from "./submission.js";

// CONVERT MONGOOSE DOC FROM MONGODB INTO DOMAIN INSTANCE
function toDomain(doc) {
  if (!doc) return null;
  return new Submission({
    id: doc._id.toString(),
    assignmentId: doc.assignmentId.toString(),
    studentId: doc.studentId.toString(),
    answers: doc.answers,
    score: doc.score,
    submittedAt: doc.submittedAt,
    gradedAt: doc.gradedAt,
    status: doc.status
  });
}

export class MongoSubmissionRepository extends ISubmissionRepository {
  async create(submission) {
    const doc = await SubmissionModel.create({
      assignmentId: submission.assignmentId,
      studentId: submission.studentId,
      answers: submission.answers,
      score: submission.score,
      submittedAt: submission.submittedAt,
      gradedAt: submission.gradedAt,
      status: submission.status
    });
    return toDomain(doc);
  }

  async findById(id) {
    const doc = await SubmissionModel.findById(id);
    return toDomain(doc);
  }

  async listByAssignment(assignmentId) {
    const docs = await SubmissionModel.find({ assignmentId });
    return docs.map(toDomain);
  }

  async listByStudent(studentId) {
    const docs = await SubmissionModel.find({ studentId });
    return docs.map(toDomain);
  }

  async update(id, submission) {
    const doc = await SubmissionModel.findByIdAndUpdate(
      id,
      {
        score: submission.score,
        submittedAt: submission.submittedAt,
        gradedAt: submission.gradedAt,
        status: submission.status
      },
      { new: true }
    );
    return toDomain(doc);
  }
}
