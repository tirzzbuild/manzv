const crypto = require('crypto');

const getPassword = () => process.env.ADMIN_PASSWORD || 'saeful26';
const getSecret = () => process.env.AUTH_SECRET || 'vk::' + getPassword();
const sign = (exp) =>
  crypto.createHmac('sha256', getSecret()).update('admin.' + exp).digest('hex');

exports.checkPassword = (input) => {
  const a = Buffer.from(String(input || ''));
  const b = Buffer.from(getPassword());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

exports.makeToken = () => {
  const exp = Date.now() + 12 * 3600 * 1000;
  return exp + '.' + sign(exp);
};

exports.verifyToken = (token) => {
  if (!token) return false;
  const [exp, sig] = String(token).split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = Buffer.from(sign(exp));
  const got = Buffer.from(sig);
  return good.length === got.length && crypto.timingSafeEqual(good, got);
};
