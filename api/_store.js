// Penyimpanan pengaturan global lewat Upstash Redis / Vercel KV (opsional).
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

exports.enabled = () => Boolean(URL_ && TOKEN);

async function cmd(args) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

exports.get = async (key) => {
  const v = await cmd(['GET', key]);
  return v ? JSON.parse(v) : null;
};
exports.set = (key, value) => cmd(['SET', key, JSON.stringify(value)]);
