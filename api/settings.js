const { verifyToken } = require('./_auth');
const store = require('./_store');

const DEFAULTS = {
  siteName: 'VidioKu',
  tagline: 'Tonton dan dengarkan apa saja',
  logo: '',
  theme: 'ungu-terang',
};
const THEMES = [
  'ungu-terang', 'ungu-gelap', 'neon', 'brutalism', 'glass',
  'pastel', 'cyberpunk', 'midnight', 'sunset', 'terminal',
];

module.exports = async (req, res) => {
  const persisted = store.enabled();

  if (req.method === 'GET') {
    let saved = null;
    try { if (persisted) saved = await store.get('vidioku:settings'); } catch (e) {}
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ settings: { ...DEFAULTS, ...(saved || {}) }, persisted });
  }

  if (req.method === 'POST') {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    if (!verifyToken(token)) return res.status(401).json({ error: 'Sesi admin habis, login lagi' });
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const clean = {
      siteName: String(body.siteName || DEFAULTS.siteName).slice(0, 40),
      tagline: String(body.tagline || '').slice(0, 80),
      logo: String(body.logo || '').slice(0, 300000),
      theme: THEMES.includes(body.theme) ? body.theme : DEFAULTS.theme,
    };
    if (!persisted) return res.status(200).json({ ok: true, persisted: false });
    try {
      await store.set('vidioku:settings', clean);
      return res.status(200).json({ ok: true, persisted: true });
    } catch (e) {
      return res.status(500).json({ error: 'Gagal menyimpan ke database' });
    }
  }

  res.status(405).json({ error: 'Method tidak diizinkan' });
};
