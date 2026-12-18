const { PrismaClient } = require('@prisma/client');

const sessionService = require('../services/sessionService');


async function startSession(req, res) {
  const userId = String(req.user.userId);

  try {
    await sessionService.startSession(userId);  
    res.status(200).json({ message: "Session started successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

async function getTotalSessionTime(req, res) {
  const { userId } = req.params;

  try {
    const sessionTime = await sessionService.getTotalSessionTime(userId);  
    res.json({ userId, sessionTime });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  startSession,
  getTotalSessionTime
};
