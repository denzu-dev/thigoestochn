# THI goes to CHN — GitHub Pages & PWABuilder

Paket aplikasi web progresif (PWA) penerjemah suara otomatis, dua arah, kamera AR real-time (ID ↔ VI & ID ↔ ZH), frasa wisata, dan itinerary China Winter Holiday 18–29 Des 2026.

## Langkah Deploy Cepat
1. Unggah semua file berikut ke **root** repositori GitHub (Public):
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon.svg`
   - `icon-192.png`
   - `icon-512.png`
   - `icon-maskable-512.png`
   - `.nojekyll` (file kosong agar folder `.well-known/` terbaca)
2. Aktifkan **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
3. Tempel URL GitHub Pages HTTPS Anda ke [pwabuilder.com](https://www.pwabuilder.com) lalu pilih **Package for stores → Android → Generate Package**.
4. Ekstrak file ZIP hasil PWABuilder dan unggah `assetlinks.json` ke path `.well-known/assetlinks.json` di repositori GitHub agar APK berjalan layar penuh tanpa bilah URL browser.

## Catatan Penggunaan di China
- Buka menu **Pengaturan** di aplikasi → pilih provider ramah China (**Zhipu AI** `open.bigmodel.cn` atau **SiliconFlow** `api.siliconflow.cn`) → tempel API Key → klik **Simpan Provider** → **Tes Koneksi AI**.
- Unduh paket suara offline **ID, VI, dan ZH** di pengaturan *Text-to-Speech* HP Android Anda.
- Tab **Frasa**, **Riwayat**, dan **Jadwal** tetap berjalan 100% offline.
