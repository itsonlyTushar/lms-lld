import { UserFactory } from "../../src/modules/users/factory.js";
import { Student } from "../../src/modules/users/student.js";
import { Instructor } from "../../src/modules/users/instructor.js";

describe("UserFactory (Factory Method)", () => {
  const base = { id: "1", name: "Jo", email: "jo@example.com", passwordHash: "hash" };

  test("creates a Student for role 'student'", () => {
    const user = UserFactory.create("student", base);
    expect(user).toBeInstanceOf(Student);
    expect(user.permissions()).toContain("submission:create");
  });

  test("creates an Instructor for role 'instructor'", () => {
    const user = UserFactory.create("instructor", base);
    expect(user).toBeInstanceOf(Instructor);
    expect(user.permissions()).toContain("assignment:create");
  });

  test("rejects unknown roles including admin", () => {
    expect(() => UserFactory.create("admin", base)).toThrow(/Unknown user role/);
    expect(() => UserFactory.create("superuser", base)).toThrow(/Unknown user role/);
  });

  test("User base class cannot be instantiated directly", async () => {
    const { User } = await import("../../src/modules/users/user.js");
    expect(() => new User(base)).toThrow(/abstract/);
  });
});
