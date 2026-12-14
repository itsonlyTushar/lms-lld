import { Student } from "./student.js";
import { Instructor } from "./instructor.js";

const roleCreators = {
  student: (data) => new Student(data),
  instructor: (data) => new Instructor(data),
};

export class UserFactory {
  static create(role, data) {
    const make = roleCreators[role];
    if (!make) {
      throw new Error(`Unknown user role: ${role}`);
    }

    return make(data);
  }

  static roles() {
    return Object.keys(roleCreators);
  }
}
