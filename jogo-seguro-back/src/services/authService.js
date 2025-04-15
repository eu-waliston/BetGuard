const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { secret, expiresIn } = require("../config/jwtConfig");

async function generateToken(user) {
  const payload = { id: user.id, role: user.role };
  return jwt.sign(payload, secret, { expiresIn });
}

async function hashPassword(password) {
  return await bcrypt.hash(password, 10);
}

async function comparePassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

module.exports = { generateToken, hashPassword, comparePassword };
