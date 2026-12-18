process.env.JWT_SECRET = "test-jwt-secret-for-jest-only";

jest.mock("../src/models/userModel", () => ({
  createUser: jest.fn(),
  getUserByUsername: jest.fn(),
}));
jest.mock("../src/services/sessionService");

const request = require("supertest");
const jwt = require("jsonwebtoken");
const sessionService = require("../src/services/sessionService");
const app = require("../src/API");
const token = jwt.sign({ userId: 1, role: "user" }, process.env.JWT_SECRET);

describe("Rotas de sessão", () => {
  beforeEach(() => jest.clearAllMocks());

  test("inicia uma sessão do usuário autenticado", async () => {
    const response = await request(app)
      .post("/api/session/start")
      .set("Authorization", "Bearer " + token)
      .send({ userId: 999 });

    expect(response.status).toBe(200);
    expect(sessionService.startSession).toHaveBeenCalledWith("1");
  });

  test("retorna o tempo da sessão do próprio usuário", async () => {
    sessionService.getTotalSessionTime.mockResolvedValue(120);
    const response = await request(app)
      .get("/1/api/session/ping")
      .set("Authorization", "Bearer " + token);

    expect(response.status).toBe(200);
    expect(response.body.userId).toBe("1");
    expect(response.body.sessionTime).toBe(120);
  });

  test("impede consultar a sessão de outro usuário", async () => {
    const response = await request(app)
      .get("/2/api/session/ping")
      .set("Authorization", "Bearer " + token);
    expect(response.status).toBe(403);
  });

  test("exige autenticação para iniciar sessão", async () => {
    const response = await request(app).post("/api/session/start").send({});
    expect(response.status).toBe(401);
  });
});
