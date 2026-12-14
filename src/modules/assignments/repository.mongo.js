import { IAssignmentRepository } from "./repository.js";
import { AssignmentModel } from "../../models/assignment.model.js";
import { Assignment } from "./assignment.js";
import { Question } from "./question.js";

// CONVERT MONGOOSE DOC FROM MONGODB INTO DOMAIN INSTANCE
function toDomain(doc) {
  if (!doc) return null;
  return new Assignment({
    id: doc._id.toString(),
    courseId: doc.courseId.toString(),
    title: doc.title,
    type: doc.type,
    instructions: doc.instructions,
    questions: doc.questions.map((q) => new Question(q)),
    maxScore: doc.maxScore,
    dueAt: doc.dueAt,
  });
}

// IMPLEMENT INTERFACE USING MONGOOSE TO PERSIST AND CALL THE ASSIGNMENTS IN DATABASE
export class MongoAssignmentRepository extends IAssignmentRepository {
  async create(assignment) {
    const doc = await AssignmentModel.create({
      courseId: assignment.courseId,
      title: assignment.title,
      type: assignment.type,
      instructions: assignment.instructions,
      questions: assignment.questions,
      maxScore: assignment.maxScore,
      dueAt: assignment.dueAt,
    });
    return toDomain(doc);
  }

  async findById(id) {
    const doc = await AssignmentModel.findById(id);
    return toDomain(doc);
  }

  async listByCourse(courseId) {
    const docs = await AssignmentModel.find({ courseId });
    return docs.map(toDomain);
  }
}
