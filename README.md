# Amezyme Dewata — Website Resmi

Website resmi **Amezyme Dewata** (*Dari Alam Untuk Alam*) untuk produk **Sabun Ecoenzyme Serbaguna** (500 ml, 1000 ml, dan 5000 ml).

## Fitur Utama
- **Desain Emerald Dewata (Mode Gelap & Mode Terang)** dengan efek *Liquid Glass*, animasi *morphing*, serta koreografi 3D pada *scroll* dan *hover*.
- **Slideshow Produk Otomatis** (termasuk tampilan kemasan 5 Liter dengan label 10 × 14,5 cm).
- **Kalkulator Takaran & Simulasi Hemat Harian** yang ramah pengunjung baru.
- **Galeri Testimoni Pelanggan** berbalut bingkai 3D *Liquid Glass*.
- **Sistem Pemesanan WhatsApp + Struk Otomatis**:
  - Pilihan **Pengantaran Gojek** (*GoSend Instant / Same Day / GrabExpress*) atau **Tempat Pengambilan**.
  - Otomatis membuat gambar **Struk Pesanan Resmi Liquid Glass** (PNG) beserta teks rincian pesanan terformat yang langsung mengarah ke WhatsApp tujuan.

## Cara Menjalankan di Komputer Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173/` di browser.

## Cara Build untuk Upload ke Hosting (Netlify / Vercel / cPanel)

```bash
npm run build
```

Hasil siap tayangnya berada di dalam folder `dist/`. Seluruh isi produk, harga, kontak, dan FAQ dapat diubah melalui satu file data di `src/data/defaultSiteData.js`.
