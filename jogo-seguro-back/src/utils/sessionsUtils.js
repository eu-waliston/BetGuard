const sessionsUtils = {};

exports.startSession = (userId) => {
  sessionsUtils[userId] = new Date();
};

exports.getTotalSessionTime = (userId) => {
  if (!sessionsUtils[userId]) return 0;

  const startTime = sessionsUtils[userId];
  const currentTime = new Date();

  return Math.floor((currentTime.getTime() - startTime.getTime()) / (1000 * 60));
};

exports.getSessions = () => {
  return sessionsUtils;
};
