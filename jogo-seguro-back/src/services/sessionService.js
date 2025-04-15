const sessions = require('../utils/sessions');

exports.startSession = (userId) => {
  sessions.startSession(userId);
};

exports.getTotalSessionTime = (userId) => {
  return sessions.getTotalSessionTime(userId);
};
