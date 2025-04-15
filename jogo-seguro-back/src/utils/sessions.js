const sessions = {};

exports.startSession = (userId) => {
  sessions[userId] = new Date();
};

exports.getTotalSessionTime = (userId) => {
  if (!sessions[userId]) return 0;

  const startTime = sessions[userId];
  const currentTime = new Date();

  return Math.floor((currentTime.getTime() - startTime.getTime()) / (1000 * 60));
};

exports.getSessions = () => {
  return sessions;
};
