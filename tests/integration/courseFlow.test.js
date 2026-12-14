import request from "supertest";
import { createApp } from "../../src/app.js";
import { startTestDb, stopTestDb } from "../setup.js";

let app;

async function registerAndLogin(role, email) {
  await request(app).post("/api/auth/register").send({ name: role, email, password: "secret123", role });
  const res = await request(app).post("/api/auth/login").send({ email, password: "secret123" });
  return { token: res.body.token, user: res.body.user };
}

beforeAll(async () => {
  await startTestDb();
  app = createApp();
});

afterAll(stopTestDb);

describe("End to end course -> submit -> grade -> notify", () => {
  test("full golden path", async () => {
    const instructor = await registerAndLogin("instructor", "instr@example.com");
    const student = await registerAndLogin("student", "stud@example.com");
    const auth = (token) => ({ Authorization: `Bearer ${token}` });

    const courseRes = await request(app)
      .post("/api/courses")
      .set(auth(instructor.token))
      .send({
        title: "ChatGPT Foundations",
        modules: [{ title: "Prompting Basics", content: "..." }]
      });
    expect(courseRes.status).toBe(201);
    const courseId = courseRes.body.id;

    const detailRes = await request(app).get(`/api/courses/${courseId}`).set(auth(student.token));
    expect(detailRes.status).toBe(200);
    expect(detailRes.body.modules[0].title).toBe("Prompting Basics");

    const enrollRes = await request(app).post(`/api/courses/${courseId}/enroll`).set(auth(student.token));
    expect(enrollRes.status).toBe(200);

    const updateRes = await request(app)
      .patch(`/api/courses/${courseId}`)
      .set(auth(instructor.token))
      .send({ description: "Updated description" });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.description).toBe("Updated description");

    const forbiddenRes = await request(app)
      .patch(`/api/courses/${courseId}`)
      .set(auth(student.token))
      .send({ description: "hack" });
    expect(forbiddenRes.status).toBe(403);

    const assignmentRes = await request(app)
      .post(`/api/courses/${courseId}/assignments`)
      .set(auth(instructor.token))
      .send({
        title: "Quiz 1",
        type: "quiz",
        maxScore: 10,
        questions: [{ text: "2+2?", correctAnswer: "4", points: 10 }]
      });
    expect(assignmentRes.status).toBe(201);
    const assignmentId = assignmentRes.body.id;

    const submissionRes = await request(app)
      .post(`/api/assignments/${assignmentId}/submissions`)
      .set(auth(student.token))
      .send({ answers: [{ questionText: "2+2?", value: "4" }] });
    expect(submissionRes.status).toBe(201);
    expect(submissionRes.body.status).toBe("submitted");
    const submissionId = submissionRes.body.id;

    const wrongVerbRes = await request(app)
      .post(`/api/submissions/${submissionId}/grade`)
      .set(auth(instructor.token))
      .send({});
    expect(wrongVerbRes.status).toBe(404);

    const gradeRes = await request(app)
      .patch(`/api/submissions/${submissionId}/grade`)
      .set(auth(instructor.token))
      .send({});
    expect(gradeRes.status).toBe(200);
    expect(gradeRes.body.status).toBe("graded");
    expect(gradeRes.body.score).toBe(10);

    const notifRes = await request(app).get("/api/notifications").set(auth(student.token));
    expect(notifRes.status).toBe(200);
    const types = notifRes.body.map((n) => n.type);
    expect(types).toEqual(expect.arrayContaining(["course.enrolled", "submission.received", "grade.posted"]));
  });
});
