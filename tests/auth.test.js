const request = require("supertest");
const app = require("../index");

describe("Auth API", () => {
  beforeAll(async () => {
    await request(app).post("/api/v1/user/registerAdmin").send({
      name: "Test Admin",
      email: "admin@test.com",
      password: "123456",
      role: "superAdmin",
    });
  });

  it("should login user", async () => {
    const res = await request(app).post("/api/v1/user/login").send({
      email: "admin@test.com",
      password: "123456",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
