const sessions = {};

function startSession(userId) {
  sessions[userId] = new Date();
}

function getTotalSessionTime(userId) {
  if (!sessions[userId]) {
    return 0;
  }

  const startTime = sessions[userId];
  const currentTime = new Date();

  return Math.floor((currentTime.getTime() - startTime.getTime()) / (1000 * 60));
}

function getSessions() {
  return sessions;
}

module.exports = { startSession, getTotalSessionTime, getSessions };
