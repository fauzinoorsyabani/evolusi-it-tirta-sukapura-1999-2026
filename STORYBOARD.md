# Storyboard — Evolusi Teknologi IT 1999–2026
**Perumda Air Minum Tirta Sukapura — Kabupaten Tasikmalaya**

> **Status:** Terimplementasi penuh pada komposisi `EvolusiIT1999-2026` (`1920×1080`, `30 fps`, `3.234` frame / `1 menit 48 detik`).  
> **Sumber data internal:**
> - Dokumen *History dan Platform Sistem Informasi Perusahaan* (Perumda Air Minum Tirta Sukapura)
> - Naskah *Master Plan IT 2027–2030 — Perumda Air Minum Tirta Sukapura*
> - Ringkasan kebutuhan *Command Center 4 Layar* Sub Bagian TI

---

## 1. Spesifikasi Video (Draf — Bisa Disesuaikan)

| Parameter | Nilai Awal | Alternatif |
| --- | --- | --- |
| **Format Utama** | `1920 × 1080` (16:9 Landscape, 30 fps) | `1080 × 1920` (9:16 Reels/Shorts) |
| **Target Durasi** | **~75 detik** (2.250 frame @ 30 fps) | 60 detik (ringkas) / 90–120 detik (narasi penuh) |
| **Arsitektur Visual** | **Blender 3D** (aset hero `.glb` / render EEVEE) + **Remotion** (timeline, tipografi, HUD, transisi, audio, logo) | Pure Remotion dulu (placeholder 3D/SVG), lalu tukar dengan aset Blender saat Blender terpasang |
| **Bahasa** | Bahasa Indonesia (formal-modern, cocok untuk presentasi pimpinan & Command Center) | — |

### Palet Warna (Diambil dari Logo Resmi Perumda Tirta Sukapura)
- **Midnight Navy (Background utama):** `#0B0D2A` *(biru tua lingkaran bawah logo)*
- **Tirta Cyan / Azure (Aksen utama & aliran air/data):** `#00AEEF` *(biru cerah logo)*
- **Warm Silver / Stone (Ring/border & label sekunder):** `#BEB9AD` *(cincin abu-abu hangat logo)*
- **Pure White (Headline & teks utama):** `#FFFFFF`
- **Aksen Era (halus, per babak):**
  - Era 1999–2004 (DOS): `#4ADE80` / `#FBBF24` *(terminal phosphor CRT)*
  - Era 2011–2012 (Online/Server): `#38BDF8` *(biru jaringan awal)*
  - Era 2015–2021 (Web & Mobile): `#00AEEF` *(cyan digital)*
  - Era 2023–2025 (Data & GIS): `#22D3EE` *(cyan-teal spasial)*
  - Era 2026+ (IoT & Command Center): `#00AEEF` + `#60A5FA` *(glow modern)*

> **Catatan teknis logo:** `logo-perumda-tirta-sukapura.webp` berbentuk lingkaran dengan latar putih persegi di sudutnya. Di Remotion, tampilkan dengan masker lingkaran (`borderRadius: '50%'`) + ring halus `#BEB9AD` agar menyatu mulus di atas background gelap.

---

## 2. Alur Babak (Dual-Track: Global IT × PDAM Tirta Sukapura)

Setiap scene menampilkan **2 jalur yang terhubung**:
1. **Atas / Konteks Global** — lompatan teknologi IT dunia pada era tersebut.
2. **Utama / Perjalanan PDAM** — tonggak sistem informasi Perumda Air Minum Tirta Sukapura + objek 3D hero di tengah/samping.

| No | Scene / Era | Durasi | Frame (30 fps) | Konteks Teknologi IT Global | Tonggak IT Perumda Tirta Sukapura | Aset 3D Hero (Blender) |
| :---: | --- | :---: | :---: | --- | --- | --- |
| **0** | **Intro / Opening** | 6 dtk | 0–179 | *"27 Tahun Evolusi Teknologi"* — dari layar DOS ke kendali real-time | Logo Perumda Air Minum Tirta Sukapura + judul *"Transformasi Teknologi Informasi 1999–2026"* | Tetes air / cincin logo 3D bertransformasi menjadi garis timeline bercahaya |
| **1** | **Era 1: Fondasi DOS & Desktop (1999–2004)** | 12 dtk | 180–539 | Y2K, PC monitor CRT, sistem operasi lokal, komputerisasi awal perkantoran | **1999:** Aplikasi Keuangan *(DOS/Desktop)*<br>**2000:** Billing System *(DOS)*<br>**2004:** Billing System & Sistem Informasi Fixed Asset *(Desktop)* | Monitor CRT beige retro dengan efek layar terminal + PC tower & floppy disk |
| **2** | **Era 2: Koneksi Online & SIMPADU (2011–2012)** | 10 dtk | 540–839 | Broadband, pembayaran elektronik (*switching*), virtualisasi & awal cloud | **2011:** Billing System — Online System via PT POS *(Desktop)*<br>**2012:** Awal Mula **SIMPADU** & Sewa Server *(transaksi digital / online payment)* | Rak server kompak + monitor LCD awal + pulsa paket data bergerak |
| **3** | **Era 3: Migrasi Web & Mobile (2015–2021)** | 15 dtk | 840–1289 | Era 4G, *mobile-first*, aplikasi web lintas perangkat, layanan publik daring | **2015:** Migrasi *Web-based* & Mobile — Billing, **CATER Apps** (Catat & Monitoring Baca Meter), Absensi/Kepegawaian<br>**2016:** Inventori Barang *(Web)*<br>**2019:** Pengaduan Online, Website Resmi & Migrasi Server<br>**2021:** Door-to-door & **Simpay** *(Mobile)* | Laptop + smartphone melayang menampilkan UI modern + node cloud |
| **4** | **Era 4: Konsolidasi Data & GIS (2023–2025)** | 12 dtk | 1290–1649 | Hybrid cloud, integrasi API, tata kelola data, pemetaan geospasial | **2023:** Perapihan Sistem & Database, Penyempurnaan Billing<br>**2024:** Prototype **GIS** & Integrasi Billing *(Join Development)*<br>**2025:** Integrasi Billing, Absensi/Kepegawaian & Inventori | Silinder database modular + layer peta topologi jaringan pipa 3D (GIS) |
| **5** | **Era 5: IoT & Command Center (2026)** | 12 dtk | 1650–2009 | IoT telemetri real-time, analitik cerdas, pusat kendali terpadu (*digital twin*) | **2026:** IoT Data Logger (*Pressure & Flow*), Finance Resource Management, Manajemen Aset/Inventori/Pelanggan, Topologi Jaringan, Hybrid Infra *(Server Tasik + Cloud)*, & **Command Center 4 Layar** *(IoT, Pendapatan Air, GIS, Absensi)* | Sensor pipa IoT 3D + rangkaian 4 layar Command Center melengkung |
| **6** | **Outlook & Closing (2027–2030)** | 8 dtk | 2010–2249 | Era *Smart Utility* & pengambilan keputusan berbasis data real-time | Teaser **Master Plan IT 2027–2030** (*Smart Water Utility*) + logo resmi + alamat `www.perumdaairminumtirtasukapura.com` | Zoom-out seluruh timeline 1999→2026→2030 menyatu ke emblem Tirta Sukapura |

---

## 3. Catatan Verifikasi Fakta (Wajib Cek ke Mentor / Tim IT Sebelum Tayang)

Berdasarkan perbandingan `history-pengembangan-aplikasi.pptx` dan `FIX - MASTER PLAN IT 2027-2030`:
1. **Aplikasi Keuangan (DOS/Desktop):** Di slide histori muncul tahun **1999**, sedangkan di narasi Bab II Master Plan disebut aplikasi keuangan sebagai muara akhir masih bertransisi dari platform DOS/desktop dan menjadi sasaran modernisasi (*Finance Resource Management*). Pastikan label di animasi membedakan **status historis** vs **target/tahap modernisasi**.
2. **Absensi & Inventori (2023–2026):** Di `history-pengembangan-aplikasi.pptx` (slide 2), poin 2023–2026 berasal dari peta jalan pengembangan; sementara di Bab II Master Plan disebutkan beberapa modul (Inventori & Absensi lama) sedang/perlu dibangun ulang atau diperbaiki agar sesuai SOTK baru. Untuk presentasi resmi, gunakan frasa yang aman (misalnya *"Tahap Integrasi & Pembaruan"* bila modul belum 100% live).
3. **2012 vs 1999:** Di Master Plan, narasi SIMPADU menyebut pengembangan TI modern dimulai 2012, sedangkan slide histori & Gambar 2.6 mencakup akar komputerisasi sejak 1999. Menyajikan keduanya secara berurutan (*1999 fondasi DOS → 2012 tonggak SIMPADU*) justru membuat cerita konsisten dan kuat.

---

## 4. Strategi Render 3D (Ramah GPU Integrated AMD Radeon)

- **Jalur A (Tercepat & fleksibel — direkomendasikan):** Buat model low/mid-poly bersih di Blender → export **`.glb`** (dengan Draco/kompresi ringan) → masukkan ke `video/public/assets/models/` → render & animasikan kamera langsung di Remotion via `@remotion/three` (*Three.js*).
- **Jalur B (Look sinematik stabil):** Render turntable / hero clip pendek (PNG transparan atau MP4 1080p) di Blender memakai engine **`BLENDER_EEVEE`** (hindari Cycles full-res kecuali untuk 1–2 still frame khusus) → taruh di `video/public/assets/renders/` → komposit teks, grafik, dan transisi di Remotion.
- **Tahap Prototype (sebelum Blender di-install):** Kita bisa langsung bangun seluruh animasi 1999–2026 di Remotion dengan visual 3D/isometrik CSS/SVG atau Three.js prosedural dulu, lalu slot aset `.glb` / render Blender tinggal ditukar tanpa merombak timing.

---

## 5. Draf Naskah Voice-Over (Untuk VoiceStudio)

Simpan hasil generate per scene ke `video/public/assets/audio/` (`vo-scene-0.wav` s.d. `vo-scene-6.wav`) agar mudah disinkronkan dengan `<Audio>` di tiap `<Sequence>` Remotion:

| File Audio | Scene | Estimasi Durasi | Naskah Narasi (Bahasa Indonesia) |
| --- | --- | :---: | --- |
| `vo-scene-0.wav` | **0. Intro** | ~5 dtk | *"Dua puluh tujuh tahun transformasi teknologi informasi — mengiringi langkah Perumda Air Minum Tirta Sukapura menuju layanan air bersih berbasis data."* |
| `vo-scene-1.wav` | **1. Era 1999–2004** | ~10 dtk | *"Dimulai dari era komputer desktop dan sistem berbasis DOS pada tahun 1999 hingga 2004 — aplikasi keuangan, billing awal, dan pencatatan aset tetap menjadi fondasi digitalisasi perusahaan."* |
| `vo-scene-2.wav` | **2. Era 2011–2012** | ~8 dtk | *"Memasuki tahun 2011 dan 2012, transaksi mulai terhubung secara daring melalui sistem pembayaran online dan lahirnya cikal bakal SIMPADU."* |
| `vo-scene-3.wav` | **3. Era 2015–2021** | ~13 dtk | *"Sejak 2015 hingga 2021, layanan bertransformasi ke platform web dan mobile — mulai dari CATER Apps baca meter, absensi kepegawaian, inventori, pengaduan online, hingga Simpay di lapangan."* |
| `vo-scene-4.wav` | **4. Era 2023–2025** | ~10 dtk | *"Pada 2023 hingga 2025, fokus diarahkan pada perapihan database, integrasi sistem billing, serta pengembangan awal pemetaan jaringan berbasis GIS."* |
| `vo-scene-5.wav` | **5. Era 2026** | ~10 dtk | *"Tahun 2026 menandai era pemantauan real-time — data logger IoT untuk tekanan dan aliran air, infrastruktur hybrid, serta integrasi Command Center empat layar."* |
| `vo-scene-6.wav` | **6. Outlook 2027–2030** | ~6 dtk | *"Melangkah ke Master Plan IT 2027 hingga 2030 — Perumda Air Minum Tirta Sukapura siap mewujudkan Smart Water Utility untuk pelayanan prima."* |

