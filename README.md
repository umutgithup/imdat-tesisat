# İmdat Tesisat — "Evinizin İşletim Sistemi" Prototipi

**Slogan:** "30 Yıllık Usta Tecrübesi, Bilgisayar Mühendisliği Hassasiyeti."  
**Bölge:** Beşiktaş & Şişli / İstanbul  
**İletişim:** `0535 457 34 77`

## İçerik & Özellikler
- `index.html` — Ana platform: İkili kimlik manifestosu, **İnteraktif Arıza Teşhis Simülatörü**, **Dijital Tesisat & Yapı Karnesi önizlemesi**, **Canlı Sensör Telemetrisi + DevOps Tadilat Pipeline'ı**, Beşiktaş/Şişli kapsama alanı ve keşif randevusu.
- `hizmetler.html` — Google Ads uyumlu `/hizmetler` dönüşüm sayfası.
- `galeri.html` — Google Ads Photo Gallery hatasını çözen, filtreli `/galeri` saha arşivi (stok fotoğraf yerine mühendislik şematikleri; gerçek saha fotoğrafları kolayca eklenebilir).
- `karne.html` — QR kod okutulduğunda doğrudan açılan bağımsız `/karne` doğrulama ekranı (`?id=DAIRE-BSK-2026-042` ve `?id=DAIRE-SIS-2026-118` destekler).
- `styles.css` — Koyu lacivert/antrasit + bakır turuncusu (`#f97316`) + su mavisi (`#0ea5e9`) tasarım sistemi ve yazdırma (`@media print`) stilleri.
- `app.js` — Karar ağacı teşhis motoru, deterministik QR SVG üreteci, X-Ray katman kaydırıcısı, canlı basınç grafiği, kaçak/otomatik vana simülasyonu, pipeline inceleyici ve WhatsApp bağlantı üreticisi.

## Önizleme
`index.html` dosyasını doğrudan tarayıcıda açabilir veya yerel bir sunucuyla (`/hizmetler`, `/galeri`, `/karne` clean URL testi için) çalıştırabilirsiniz.

## Canlıya Alırken (Google Ads Temiz URL)
Vercel / Netlify / Cloudflare Pages'te `cleanUrls: true` ayarıyla `hizmetler.html` → `/hizmetler`, `galeri.html` → `/galeri`, `karne.html` → `/karne` olarak otomatik sunulur.
