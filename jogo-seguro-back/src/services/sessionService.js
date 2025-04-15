const sessions = require('../utils/sessionsUtils');

exports.startSession = (userId) => {
  sessions.startSession(userId);
};

exports.getTotalSessionTime = (userId) => {
  return sessions.getTotalSessionTime(userId);
};
