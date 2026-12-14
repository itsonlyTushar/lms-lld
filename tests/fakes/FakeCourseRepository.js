let counter = 0;

export class FakeCourseRepository {
  #courses = new Map();

  async create(course) {
    course.id = String(++counter);
    this.#courses.set(course.id, course);
    return course;
  }

  async findById(id) {
    return this.#courses.get(String(id)) || null;
  }

  async list() {
    return [...this.#courses.values()];
  }

  async update(id, patch) {
    const course = this.#courses.get(String(id));
    if (!course) return null;
    if (patch.$addToSet) {
      for (const [key, value] of Object.entries(patch.$addToSet)) {
        course[key] = course[key] || [];
        if (!course[key].includes(value)) course[key].push(value);
      }
    } else {
      Object.assign(course, patch);
    }
    return course;
  }
}
