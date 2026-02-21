const request = require("supertest");
const app = require("../index");

describe("Student API", () => {
  it("should not create student without auth", async () => {
    const res = await request(app).post("/api/v1/user/create-student").send({
      name: "Test",
      email: "test@test.com",
      password: "123456",
      address: "Bhopal",
      contactNumber: "8888888888",
    });

    expect(res.statusCode).toBe(401);
  });
});
