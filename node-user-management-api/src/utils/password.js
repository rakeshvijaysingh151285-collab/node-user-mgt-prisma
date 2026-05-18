const bcryptjs = require('bcryptjs');

/**
 * Hash password
 */
const hashPassword = async (password) => {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
};

/**
 * Compare password with hash
 */
const comparePassword = async (password, hash) => {
  return bcryptjs.compare(password, hash);
};

module.exports = {
  hashPassword,
  comparePassword
};
