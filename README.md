# VidioKu - website mirip YouTube (ungu + putih)

## Deploy ke Vercel
1. Upload folder ini ke GitHub, lalu Import di vercel.com (tanpa build command, tanpa framework).
2. Di Project Settings > Environment Variables, isi:
   - `ADMIN_PASSWORD` = password admin (kalau kosong, default `saeful26`)
   - `AUTH_SECRET` = teks acak panjang (opsional, memperkuat token login)
   - `SEARCH_ENDPOINT` = URL endpoint pencarian dengan `{q}` sebagai kata kunci
     contoh: `https://apis.wilz.eu.cc/<path-pencarian>?q={q}`
   - `DOWNLOAD_ENDPOINT` = URL endpoint unduh dengan `{url}` dan `{type}` (mp3/mp4)
     contoh: `https://apis.wilz.eu.cc/<path-unduh>?url={url}&type={type}`
3. Agar nama web, logo, dan tema berlaku untuk SEMUA pengunjung, tambahkan database:
   Vercel > Storage > Upstash Redis (atau KV). Variabel `KV_REST_API_URL` / `KV_REST_API_TOKEN`
   terisi otomatis. Tanpa ini, pengaturan hanya tersimpan di browser admin.
4. Redeploy, lalu buka `domainmu.com/admin` dan masuk dengan password.

## Admin
- Tidak ada tombol atau link ke admin di situs publik. Aksesnya hanya lewat `/admin`.
- Isi: nama web, slogan, logo (unggah atau URL), dan 10 tema (Ungu Terang, Ungu Gelap, Neon,
  Brutalism, Glass, Pastel, Cyberpunk, Midnight, Sunset, Terminal).
- Pengunjung juga bisa ganti tema sendiri lewat ikon palet di header.

## Offline
Situs adalah PWA: bisa di-install dari browser, dan tampilan, riwayat, serta hasil pencarian
terakhir tetap terbuka saat offline. Memutar video tetap butuh internet.
