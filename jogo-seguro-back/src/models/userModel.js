const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createUser(username, password, email) {
  const normalizedUsername = username.trim();
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await prisma.user.findFirst({
    where: { OR: [{ username: normalizedUsername }, { email: normalizedEmail }] },
    select: { id: true },
  });
  if (existing) {
    const error = new Error("Usuário ou e-mail já cadastrado.");
    error.code = "USER_EXISTS";
    throw error;
  }

  return prisma.user.create({
    data: { username: normalizedUsername, password, email: normalizedEmail },
    select: { id: true, username: true, email: true, role: true },
  });
}

async function getUserByUsername(username) {
  return prisma.user.findFirst({ where: { username: username.trim() } });
}

module.exports = { createUser, getUserByUsername };
