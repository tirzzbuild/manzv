const { checkPassword, makeToken } = require('./_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method tidak diizinkan' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (!checkPassword(body.password)) {
    await new Promise((r) => setTimeout(r, 600)); // perlambat tebakan password
    return res.status(401).json({ error: 'Password salah' });
  }
  res.status(200).json({ token: makeToken() });
};
