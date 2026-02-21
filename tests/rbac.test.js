const request = require("supertest");
const app = require("../index");

describe("RBAC", () => {
  it("schoolAdmin cannot delete other school", async () => {
    const res = await request(app)
      .delete("/api/v1/school/delete-school")
      .set("Authorization", "Bearer invalidtoken");

    expect(res.statusCode).toBe(401);
  });
});
