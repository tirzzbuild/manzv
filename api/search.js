const DEMO = [
  ['S0Kez6MERGE', 'Hindia - Cincin (Official Lyric Video)', 'Hindia', '4:27', 143239778, '3 tahun lalu'],
  ['98hXjUqfqhE', 'Hindia - Cincin (Official Music Video)', 'Hindia', '4:49', 0, ''],
  ['HaLgBV-Vo7k', 'Hindia - Cincin | Lirik Lagu', 'Indolirik', '4:27', 0, ''],
  ['ERQSaAlCdl4', 'Hindia - Cincin (Live Recorded Version)', 'Hindia', '4:33', 0, ''],
  ['CXTwztkSKXk', 'Lirik lagu | Cincin-Hindia', 'liriklagu.', '4:27', 0, ''],
  ['-BhJFhyG9lQ', 'Cincin (Lirik) - Hindia', 'Untuk Hari Ini - Candu Lirik', '19:30', 0, ''],
].map(([id, title, author, duration, views, ago]) => ({
  id, title, author, duration, views, ago, url: 'https://youtube.com/watch?v=' + id,
}));

const idFrom = (url) => (String(url).match(/[?&]v=([\w-]{11})/) || [])[1];

function normalize(json) {
  const r = (json && json.result) || {};
  const items = [];
  const seen = new Set();
  const push = (v) => {
    const id = v.id || idFrom(v.url);
    if (!id || seen.has(id)) return;
    seen.add(id);
    items.push({
      id,
      title: v.title || 'Tanpa judul',
      author: v.author || '',
      duration: v.duration || '',
      views: v.views || 0,
      ago: v.ago || '',
      url: 'https://youtube.com/watch?v=' + id,
    });
  };
  if (r.video) push(r.video);
  (r.search || []).forEach(push);
  (r.results || []).forEach(push);
  return items;
}

module.exports = async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.status(400).json({ error: 'Kata kunci kosong' });

  const tpl = process.env.SEARCH_ENDPOINT; // contoh: https://apis.wilz.eu.cc/....?q={q}
  if (!tpl) return res.status(200).json({ demo: true, items: DEMO });

  try {
    const r = await fetch(tpl.replace('{q}', encodeURIComponent(q)));
    const json = await r.json();
    const items = normalize(json);
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ items });
  } catch (e) {
    return res.status(502).json({ error: 'Gagal menghubungi API pencarian' });
  }
};
