jest.mock("../src/config/jwtConfig", () => ({ secret: "test-secret" }));
jest.mock("jsonwebtoken", () => ({
  verify: jest.fn((token, secret, callback) => {
    if (token === "user-token") return callback(null, { userId: 7, role: "user" });
    if (token === "admin-token") return callback(null, { userId: 1, role: "admin" });
    return callback(new Error("invalid token"));
  }),
}));
const express = require("express");
const request = require("supertest");
const { authenticateToken, requireAdmin, authorizeSelfOrAdmin } = require("../src/middlewares/authMiddleware");
const app = express();
app.use(express.json());
app.get("/users/:userId", authenticateToken, authorizeSelfOrAdmin, (req, res) => res.json({ userId: req.params.userId }));
app.get("/admin", authenticateToken, requireAdmin, (_req, res) => res.json({ ok: true }));

describe("JWT authorization middleware", () => {
  test("rejects requests without a bearer token", async () => {
    const response = await request(app).get("/users/7");
    expect(response.status).toBe(401);
  });
  test("allows users to access their own data", async () => {
    const response = await request(app).get("/users/7").set("Authorization", "Bearer user-token");
    expect(response.status).toBe(200);
  });
  test("blocks users from accessing another user's data", async () => {
    const response = await request(app).get("/users/8").set("Authorization", "Bearer user-token");
    expect(response.status).toBe(403);
  });
  test("allows administrators to access another user's data", async () => {
    const response = await request(app).get("/users/8").set("Authorization", "Bearer admin-token");
    expect(response.status).toBe(200);
  });
  test("blocks regular users from administrator endpoints", async () => {
    const response = await request(app).get("/admin").set("Authorization", "Bearer user-token");
    expect(response.status).toBe(403);
  });
  test("allows administrators into administrator endpoints", async () => {
    const response = await request(app).get("/admin").set("Authorization", "Bearer admin-token");
    expect(response.status).toBe(200);
  });
});
