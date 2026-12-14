import { CourseBuilder } from "../../src/modules/courses/builder.js";

describe("CourseBuilder (Builder)", () => {
  test("builds a course step by step", () => {
    const course = new CourseBuilder()
      .withTitle("ChatGPT 101")
      .withInstructor("instr-1")
      .withDescription("Intro course")
      .addModule("Module 1", "content")
      .addModule("Module 2")
      .build();

    expect(course.title).toBe("ChatGPT 101");
    expect(course.description).toBe("Intro course");
    expect(course.modules).toHaveLength(2);
    expect(course.modules[0].content).toBe("content");
    expect(course.modules[1].content).toBe("");
  });

  test("defaults description when not set", () => {
    const course = new CourseBuilder().withTitle("Minimal").withInstructor("instr-1").build();
    expect(course.description).toBe("");
    expect(course.modules).toEqual([]);
  });

  test("requires a title", () => {
    expect(() => new CourseBuilder().withInstructor("instr-1").build()).toThrow(/title/);
  });

  test("requires an instructor", () => {
    expect(() => new CourseBuilder().withTitle("No owner").build()).toThrow(/instructorId/);
  });
});
