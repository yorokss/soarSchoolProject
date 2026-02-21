const request = require("supertest");
const app = require("../index");

let token;

beforeAll(async () => {
  // register superAdmin
  await request(app).post("/api/v1/user/registerAdmin").send({
    name: "School Admin",
    email: "school@test.com",
    password: "123456",
    role: "superAdmin",
  });

  // login
  const res = await request(app).post("/api/v1/user/login").send({
    email: "school@test.com",
    password: "123456",
  });

  token = res.body.token;
});

describe("School API", () => {
  it("should create school", async () => {
    const res = await request(app)
      .post("/api/v1/user/school")
      .set("Authorization", `Bearer ${token}`)
      .send({
        schoolName: "Test School",
        address: "Test Address",
        contactNumber: "9999999999",
      });

    expect(res.statusCode).toBe(201);
  });
});
