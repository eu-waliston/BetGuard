const { PrismaClient } = require('@prisma/client');

const globalForPrisma = global;

const prismaService = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prismaService;
}

module.exports = prismaService;
