process.env.JWT_SECRET = "test-jwt-secret-for-jest-only";

jest.mock("../src/models/userModel", () => ({
  createUser: jest.fn(),
  getUserByUsername: jest.fn(),
}));

const request = require("supertest");
const bcrypt = require("bcrypt");
const userModel = require("../src/models/userModel");
const app = require("../src/API");

describe("Rotas de autenticação", () => {
  let passwordHash;

  beforeAll(async () => {
    passwordHash = await bcrypt.hash("password123", 4);
  });

  beforeEach(() => {
    jest.clearAllMocks();
    userModel.createUser.mockResolvedValue({ id: 21, username: "testuser", email: "test@example.com" });
    userModel.getUserByUsername.mockResolvedValue({
      id: 21,
      username: "testuser",
      email: "test@example.com",
      password: passwordHash,
      role: "user",
    });
  });

  test("registra um usuário", async () => {
    const response = await request(app).post("/api/register").send({
      username: "testuser",
      password: "password123",
      email: "test@example.com",
    });
    expect(response.status).toBe(201);
    expect(response.body.username).toBe("testuser");
    expect(userModel.createUser).toHaveBeenCalledTimes(1);
  });

  test("rejeita cadastro sem campos obrigatórios", async () => {
    const response = await request(app).post("/api/register").send({ username: "testuser" });
    expect(response.status).toBe(400);
  });

  test("realiza login e retorna token JWT", async () => {
    const response = await request(app).post("/api/login").send({
      username: "testuser",
      password: "password123",
    });
    expect(response.status).toBe(200);
    expect(response.body.token).toBeTruthy();
    expect(response.body.userId).toBe(21);
  });

  test("rejeita senha incorreta", async () => {
    const response = await request(app).post("/api/login").send({
      username: "testuser",
      password: "wrong-password",
    });
    expect(response.status).toBe(401);
  });

  test("retorna erro genérico quando o usuário não existe", async () => {
    userModel.getUserByUsername.mockResolvedValueOnce(null);
    const response = await request(app).post("/api/login").send({
      username: "missing",
      password: "password123",
    });
    expect(response.status).toBe(401);
  });
});
