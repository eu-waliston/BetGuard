jest.mock("../src/services/prismaService", () => ({
  $transaction: jest.fn(),
}));

const prisma = require("../src/services/prismaService");
const { processIntegratedBet } = require("../src/services/integratedBetService");

describe("processIntegratedBet", () => {
  beforeEach(() => jest.clearAllMocks());

  test("debits deposits and creates a bet in one serializable transaction", async () => {
    const tx = {
      deposito: {
        findMany: jest.fn().mockResolvedValue([
          { id: 1, value: 40, timestamp: new Date("2026-01-01") },
          { id: 2, value: 100, timestamp: new Date("2026-01-02") },
        ]),
        delete: jest.fn().mockResolvedValue({}),
        update: jest.fn().mockResolvedValue({}),
      },
      aposta: { create: jest.fn().mockResolvedValue({ id: 9, value: 60, userId: "7" }) },
    };
    prisma.$transaction.mockImplementation(async (callback, options) => {
      expect(options.isolationLevel).toBe("Serializable");
      return callback(tx);
    });

    const result = await processIntegratedBet("7", 60);

    expect(tx.deposito.delete).toHaveBeenCalledWith({ where: { id: 1 } });
    expect(tx.deposito.update).toHaveBeenCalledWith({ where: { id: 2 }, data: { value: 80 } });
    expect(tx.aposta.create).toHaveBeenCalledWith({ data: { userId: "7", value: 60 } });
    expect(result.newBet.id).toBe(9);
  });

  test("rejects bets above the available balance without creating a bet", async () => {
    const tx = {
      deposito: { findMany: jest.fn().mockResolvedValue([{ id: 1, value: 10 }]) },
      aposta: { create: jest.fn() },
    };
    prisma.$transaction.mockImplementation(async (callback) => callback(tx));

    await expect(processIntegratedBet("7", 20)).rejects.toThrow("Saldo insuficiente");
    expect(tx.aposta.create).not.toHaveBeenCalled();
  });

  test("rejects invalid user IDs and values", async () => {
    await expect(processIntegratedBet("invalid", 20)).rejects.toThrow("Dados inválidos");
    await expect(processIntegratedBet("7", -1)).rejects.toThrow("Dados inválidos");
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
