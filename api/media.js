module.exports = async (req, res) => {
  const url = String(req.query.url || '');
  const type = req.query.type === 'mp4' ? 'mp4' : 'mp3';
  if (!/^https:\/\/(www\.)?youtube\.com\/watch\?v=[\w-]{11}/.test(url)) {
    return res.status(400).json({ error: 'URL video tidak valid' });
  }
  const tpl = process.env.DOWNLOAD_ENDPOINT; // contoh: https://apis.wilz.eu.cc/....?url={url}&type={type}
  if (!tpl) {
    return res.status(501).json({ error: 'DOWNLOAD_ENDPOINT belum diisi di Vercel' });
  }
  try {
    const r = await fetch(tpl.replace('{url}', encodeURIComponent(url)).replace('{type}', type));
    const j = await r.json();
    const file = j && j.result && j.result.file;
    if (!file || !file.url) return res.status(502).json({ error: 'API tidak mengembalikan file' });
    return res.status(200).json({ url: file.url, name: file.name, size: file.size, type });
  } catch (e) {
    return res.status(502).json({ error: 'Gagal menghubungi API unduhan' });
  }
};
