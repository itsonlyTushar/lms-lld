import { ICourseRepository } from "./repository.js";
import { CourseModel } from "../../models/course.model.js";
import { Course } from "./course.js";
import { CourseModule } from "./module.js";

// CONVERT MONGOOSE DOCS FROM MONGODB INTO DOMAIN INSTANCE
function toDomain(doc) {
  if (!doc) return null;
  return new Course({
    id: doc._id.toString(),
    title: doc.title,
    description: doc.description,
    instructorId: doc.instructorId.toString(),
    modules: doc.modules.map(
      (mod) => new CourseModule({ title: mod.title, content: mod.content })
    ),
    enrolledStudentIds: doc.enrolledStudentIds.map(String)
  });
}

export class MongoCourseRepository extends ICourseRepository {
  async create(course) {
    const doc = await CourseModel.create({
      title: course.title,
      description: course.description,
      instructorId: course.instructorId,
      modules: course.modules
    });
    return toDomain(doc);
  }

  async findById(id) {
    const doc = await CourseModel.findById(id);
    return toDomain(doc);
  }

  async list() {
    const docs = await CourseModel.find();
    return docs.map(toDomain);
  }

  async update(id, patch) {
    const doc = await CourseModel.findByIdAndUpdate(id, patch, { new: true });
    return toDomain(doc);
  }
}
