const request = require("supertest");
const express = require("express");
const limiter = require("../src/middlewares/limiterMiddleware");

const app = express();
app.use(limiter);
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

describe("Rate limiter global", () => {
  test("permite requisições dentro do limite configurado", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });
});
