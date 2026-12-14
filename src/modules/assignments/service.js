import { Assignment } from "./assignment.js";
import { Question } from "./question.js";
import { ApiError } from "../../shared/utils/ApiError.js";

// ASSIGNMENT BUSINESS LOGIC - WILL MANAGE THE BRIDGE BETWEEN ASSIGNMENT AND COURSE
export class AssignmentService {
  constructor(assignments, courses) {
    this.assignments = assignments;
    this.courses = courses;
  }

  async create(
    instructor,
    courseId,
    { title, type, instructions = "", questions = [], maxScore, dueAt },
  ) {
    const course = await this.courses.findById(courseId);
    if (!course) throw new ApiError(404, "Course not found");
    if (!course.isOwnedBy(instructor.id)) {
      throw new ApiError(403, "You do not own this course");
    }

    const assignment = new Assignment({
      courseId,
      title,
      type,
      instructions,
      questions: questions.map((q) => new Question(q)),
      maxScore,
      dueAt,
    });
    return this.assignments.create(assignment);
  }

  async getById(id) {
    const assignment = await this.assignments.findById(id);
    if (!assignment) throw new ApiError(404, "Assignment not found");
    return assignment;
  }

  async listByCourse(courseId) {
    return this.assignments.listByCourse(courseId);
  }
}
