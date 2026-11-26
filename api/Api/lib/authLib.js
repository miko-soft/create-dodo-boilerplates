const crypto = require('crypto');

const AUTH_ENCRYPTION_KEY = process.env.AUTH_ENCRYPTION_KEY;
const ALGORITHM = 'aes-256-gcm';
const PWD_SALT = process.env.PWD_SALT;

module.exports.encodeString = (text) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(AUTH_ENCRYPTION_KEY, 'hex'), iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  return `${iv.toString('hex')}:${authTag}:${encrypted}`;
};

module.exports.decodeString = (encodedText) => {
  const [ivHex, authTagHex, encryptedData] = encodedText.split(':');
  const decipher = crypto.createDecipheriv(ALGORITHM, Buffer.from(AUTH_ENCRYPTION_KEY, 'hex'), Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
  let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
};

module.exports.pwdEncrypt = (password) => {
  return crypto.pbkdf2Sync(password, PWD_SALT, 1000, 32, 'sha512').toString('hex');
};
