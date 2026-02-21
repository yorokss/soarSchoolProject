const request = require("supertest");
const app = require("../index");

describe("Class API", () => {
  it("should fail without token", async () => {
    const res = await request(app).post("/api/v1/class/create-class").send({});

    expect(res.statusCode).toBe(401);
  });
});
