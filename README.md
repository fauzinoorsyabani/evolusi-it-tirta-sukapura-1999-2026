# Transformasi Teknologi Informasi (1999–2026) — Perumda Air Minum Tirta Sukapura

Film animasi dokumenter singkat berbasis kode (**Remotion + React + TypeScript**) yang merangkum **27 tahun perjalanan transformasi Teknologi Informasi** (1999–2026) hingga outlook **Master Plan TI 2027–2030 (*Smart Water Utility*)** di **Perumda Air Minum Tirta Sukapura Kabupaten Tasikmalaya**, dipadukan dengan konteks perkembangan teknologi IT global di setiap zamannya.

Dirancang dengan pendekatan **editorial dokumenter sinematik** — permukaan *matte* solid bergaya arsip (tanpa gradien neon atau kartu kaca generik), tipografi serif/sans/mono yang tenang, variasi tata letak berbeda di setiap babak, narasi suara Bahasa Indonesia, subtitle tersinkronisasi per frasa, dan latar musik *felt-piano* prosedural.

---

## Pratinjau Tiap Babak

| Prolog — Opening Title (`00:00`) | Babak I — Fondasi DOS & Desktop (`1999–2004`) |
| :---: | :---: |
| ![Prolog](./docs/previews/00-intro.png) | ![Babak I 1999-2004](./docs/previews/01-dos.png) |

| Babak II — Koneksi Daring & SIMPADU (`2011–2012`) | Babak III — Migrasi Web & Mobile (`2015–2021`) |
| :---: | :---: |
| ![Babak II 2011-2012](./docs/previews/02-online.png) | ![Babak III 2015-2021](./docs/previews/03-webmobile.png) |

| Babak IV — Konsolidasi Data & GIS (`2023–2025`) | Babak V — IoT & Command Center (`2026`) |
| :---: | :---: |
| ![Babak IV 2023-2025](./docs/previews/04-gis.png) | ![Babak V 2026](./docs/previews/05-command.png) |

| Epilog — Menuju Smart Water Utility (`2027–2030`) |
| :---: |
| ![Epilog 2027-2030](./docs/previews/06-closing.png) |

---

## Spesifikasi Film

| Parameter | Detail |
| --- | --- |
| **ID Komposisi** | `EvolusiIT1999-2026` |
| **Resolusi & Frame Rate** | `1920 × 1080` (Full HD 16:9), `30 fps` |
| **Total Durasi** | **`1 menit 48 detik`** (`3.234` frame, termasuk 6 transisi *cross-dissolve* `18` frame / `0.6` dtk) |
| **Framework Video** | Remotion `4.0.549`, React `19`, TypeScript `5.9` |
| **Audio** | Voice-over Bahasa Indonesia (`id-ID-ArdiNeural`, `rate -10%`, `pitch -2Hz`) + BGM *felt-piano* stereo (`108` dtk) + SFX *film-breath* lembut |
| **Tipografi** | `Newsreader` (Display Serif & *Italic*), `Plus Jakarta Sans` (Body), `IBM Plex Mono` (Data, Tahun, Kode Babak) |
| **Dukungan 3D & VO Lokal** | Folder `blender/` siap untuk aset 3D `.glb` / render EEVEE & script `scripts/generate-vo.ps1` siap untuk VoiceStudio lokal |

---

## Alur Cerita & Pembagian 7 Babak

Setiap babak menggabungkan **konteks evolusi IT global**, **tonggak sistem internal Perumda Air Minum Tirta Sukapura**, **indikator pergeseran alur kerja**, dan **komposisi visual yang unik**:

| Babak | Rentang Tahun | Durasi | Tema Visual & Layout | Ringkasan Alur & Tonggak Utama |
| :--- | :---: | :---: | :--- | :--- |
| **Prolog** | `1999–2026` | `11.6 dtk` | *Matte Charcoal* (`#0D1016`) · Title card asimetris + indeks 5 babak | Pembukaan 27 tahun perjalanan TI Tirta Sukapura dari pencatatan manual menuju layanan berbasis data. |
| **Babak I** | `1999–2004` | `18.0 dtk` | *Warm Archival Paper* (`#EFECE5`) · Split terminal DOS + tabel ledger Swiss | **1999** Aplikasi Keuangan (DOS/Desktop) · **2000** Billing System Awal (DOS) · **2004** Billing & Fixed Asset (Desktop). |
| **Babak II** | `2011–2012` | `15.8 dtk` | *Deep Matte Slate* (`#101622`) · Widescreen poster + skema arsitektur blueprint | **2011** Billing Online via *switching* PT Pos · **2012** Awal mula **SIMPADU** & sewa server terpusat. |
| **Babak III** | `2015–2021` | `18.8 dtk` | *Gallery Ivory* (`#F3F1EB`) · Kronologi 4 kolom horizontal tersinkronisasi | **2015** Migrasi Web Billing, CATER Apps baca meter & Kepegawaian · **2016** Inventori Web · **2019** Pengaduan Online, Website Resmi & Migrasi Server · **2021** Door-to-Door & Simpay Mobile. |
| **Babak IV** | `2023–2025` | `16.8 dtk` | *Deep Matte Slate* (`#101622`) · Split editorial + peta topografi & jaringan pipa GIS | **2023** Perapihan Sistem & Database · **2024** Purwarupa GIS & Integrasi Billing (*join development*) · **2025** Tahap integrasi billing, absensi & inventori. |
| **Babak V** | `2026` | `15.4 dtk` | *Matte Obsidian* (`#0D1016`) · Dinding 4 monitor *Command Center* | **2026** IoT Data Logger (*Pressure & Flow*), modernisasi Keuangan/Aset/Pelanggan, infrastruktur hybrid (*Server Tasik + Cloud*), dan **Command Center 4 Layar** (*IoT, Pendapatan Air, GIS, Absensi*). |
| **Epilog** | `2027–2030` | `15.0 dtk` | *Warm Archival Paper* (`#EFECE5`) · *End-title* luas + garis kontinuitas 1999–2030 | Pijakan menuju **Master Plan TI 2027–2030** (*Smart Water Utility*) dan identitas resmi perusahaan. |

---

## Sistem Desain Editorial

Alih-alih menggunakan gradien neon atau kartu kaca (*glassmorphism*), seluruh frame disusun dengan disiplin desain cetak & film dokumenter:

* **Irama Gelap–Terang (Paper & Ink Cadence):** Babak bergantian antara latar kertas arsip hangat (`#EFECE5` / `#F3F1EB`) dan charcoal/slate gelap (`#0D1016` / `#101622`) agar ritme tontonan terasa hidup dan tidak monoton.
* **Warna Terkendali dari Logo Resmi:** Aksen utama diambil langsung dari identitas Perumda Tirta Sukapura — Biru Tirta (`#0073A8` di atas kertas / `#1AA5E0` di atas gelap) dan abu batu hangat (`#BEB9AD`).
* **Tekstur & Motion Organik:** *35mm film grain* tipis berbasis SVG `<feTurbulence>` yang melangkah halus per 3 frame, garis hairline `1px`, *masked baseline text reveal*, dan kurva easing editorial `cubic-bezier(0.22, 1, 0.36, 1)` tanpa pantulan kartun.
* **Subtitle Sinema:** Tampil per frasa mengikuti timestamp aktual di `video/public/assets/audio/vo-timing.json` dengan `textWrap: "balance"` agar tidak muncul kata yatim (*orphan word*).

---

## Struktur Direktori

```text
.
├── docs/
│   └── previews/                       # 7 screenshot pratinjau tiap babak (960×540)
├── blender/                            # Ruang kerja opsional untuk aset 3D Blender (bpy / .blend / .glb)
│   ├── scripts/
│   ├── scenes/
│   └── exports/
├── scripts/
│   ├── generate-audio.py               # Generator reproducible: voice-over (edge-tts) + BGM felt-piano + SFX
│   └── generate-vo.ps1                 # Pipeline opsional untuk voice-over lokal via VoiceStudio API (:3900)
├── video/                              # Proyek utama Remotion
│   ├── public/assets/
│   │   ├── logo-perumda-tirta-sukapura.webp
│   │   ├── audio/                      # bgm.wav, sfx-transition.wav, vo-scene-0..6.mp3, .vtt, vo-timing.json
│   │   ├── models/                     # Slot aset .glb dari Blender (@remotion/three)
│   │   └── renders/                    # Slot PNG sequence / clip EEVEE dari Blender
│   └── src/
│       ├── Root.tsx                    # Registrasi komposisi EvolusiIT1999-2026 & defaultProps
│       ├── EvolusiIT.tsx               # Orkestrasi TransitionSeries, audio mixing, & jeda napas narator
│       ├── data/
│       │   └── timeline.ts             # Durasi frame, jeda VO, & cue subtitle per frasa
│       ├── design/
│       │   ├── fonts.ts                # Loader @remotion/google-fonts (Newsreader, Plus Jakarta Sans, IBM Plex Mono)
│       │   └── tokens.ts               # Palet warna matte PAPER & INK, kurva easing, safe area
│       ├── components/
│       │   └── FilmPrimitives.tsx      # FilmGrain, RevealMask, FadeSettle, HairlineRule, PdMark, EditorialHeader, CinemaSubtitle
│       └── scenes/
│           ├── IntroScene.tsx          # Prolog
│           ├── Scene1Dos.tsx           # Babak I (1999–2004)
│           ├── Scene2Online.tsx        # Babak II (2011–2012)
│           ├── Scene3WebMobile.tsx     # Babak III (2015–2021)
│           ├── Scene4Gis.tsx           # Babak IV (2023–2025)
│           ├── Scene5Command.tsx       # Babak V (2026)
│           └── ClosingScene.tsx        # Epilog (2027–2030)
├── STORYBOARD.md                       # Naskah lengkap, palet, catatan verifikasi fakta, & panduan render
└── README.md
```

---

## Cara Menjalankan Proyek

### Prasyarat
* **Node.js** `20.19+` / `22.13+` / `24+` (LTS disarankan) & **npm**
* *(Opsional, untuk regenerate audio)* **Python 3.10+** dan `pip install edge-tts`

### 1. Instalasi & Preview Interaktif (Remotion Studio)

```bash
cd video
npm install
npm run dev
```

Buka **http://localhost:3000/EvolusiIT1999-2026** di browser.  
Di panel **Props** Remotion Studio, kamu dapat menyalakan/mematikan:
* `enableVoiceOver` (`true` / `false`)
* `enableMusic` (`true` / `false`)

### 2. Verifikasi Kualitas Kode (ESLint + TypeScript)

```bash
cd video
npm run lint
```

### 3. Render Video Final (`.mp4` Full HD 1080p)

```bash
cd video
npx remotion render EvolusiIT1999-2026 out/evolusi-it-1999-2026.mp4
```

Untuk merender satu frame gambar pratinjau (*still*):

```bash
cd video
npx remotion still EvolusiIT1999-2026 out/frame-preview.png --frame=720
```

---

## Regenerate Audio (Voice-Over & Musik Latar)

### Opsi A — Otomatis via Python (`edge-tts` + Sintesis BGM Felt-Piano)

```bash
pip install edge-tts
python scripts/generate-audio.py
```

Script ini menghasilkan ulang:
* `video/public/assets/audio/vo-scene-0.mp3` s.d. `vo-scene-6.mp3` + `.vtt` + `vo-timing.json`
* `video/public/assets/audio/bgm.wav` (`108` detik stereo)
* `video/public/assets/audio/sfx-transition.wav` (`0.6` detik stereo)

### Opsi B — Voice-Over Lokal Offline via VoiceStudio

Jika ingin mengganti narator dengan suara kloning/desain lokal melalui [VoiceStudio](https://github.com/debpalash/VoiceStudio) (`http://localhost:3900`):

```powershell
.\scripts\generate-vo.ps1 -GenerateCaptions
```

---

## Pengembangan Lanjutan (Opsional)

* **Integrasi 3D Blender:** Buat aset 3D ringan (`.glb` atau render `BLENDER_EEVEE`) di folder `blender/`, salin ke `video/public/assets/models/` atau `renders/`, lalu integrasikan dengan `@remotion/three`.
* **Agent Skills (jika ingin dipasang kembali):**
  * Remotion: `npx skills add remotion-dev/skills`
  * Blender 5.x: https://github.com/EL4CTEO/blender-skills
  * VoiceStudio: `npx skills add debpalash/VoiceStudio`

---

## Catatan Lisensi & Penggunaan

* Kode sumber animasi di repositori ini disusun untuk kebutuhan presentasi & dokumentasi transformasi TI **Perumda Air Minum Tirta Sukapura Kabupaten Tasikmalaya**.
* **Remotion:** gratis untuk penggunaan individu dan tim kecil hingga 3 orang; untuk pemakaian komersial/organisasi lebih besar, mengacu pada [ketentuan lisensi Remotion](https://www.remotion.dev/docs/license/pricing).
* **Logo Perumda Air Minum Tirta Sukapura** merupakan identitas resmi perusahaan.
