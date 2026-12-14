import request from "supertest";
import { createApp } from "../../src/app.js";
import { startTestDb, stopTestDb } from "../setup.js";

let app;

beforeAll(async () => {
  await startTestDb();
  app = createApp();
});

afterAll(stopTestDb);

describe("Auth flow", () => {
  test("register then login returns usable JWT", async () => {
    const registerRes = await request(app).post("/api/auth/register").send({
      name: "Sam Student",
      email: "sam@example.com",
      password: "secret123",
      role: "student"
    });
    expect(registerRes.status).toBe(201);
    expect(registerRes.body.user.role).toBe("student");
    expect(registerRes.body.token).toBeDefined();

    const loginRes = await request(app).post("/api/auth/login").send({
      email: "sam@example.com",
      password: "secret123"
    });
    expect(loginRes.status).toBe(200);

    const meRes = await request(app).get("/api/users/me").set("Authorization", `Bearer ${loginRes.body.token}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.email).toBe("sam@example.com");
  });

  test("reject duplicate email registration", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Sam Again",
      email: "sam@example.com",
      password: "secret123",
      role: "student"
    });
    expect(res.status).toBe(409);
  });

  test("reject wrong password", async () => {
    const res = await request(app).post("/api/auth/login").send({ email: "sam@example.com", password: "wrong" });
    expect(res.status).toBe(401);
  });
});
