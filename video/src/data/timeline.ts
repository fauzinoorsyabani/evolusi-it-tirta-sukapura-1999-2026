import type { SubtitleCue } from "../components/FilmPrimitives";

export const FPS = 30;
export const TRANSITION_FRAMES = 18; // 0.6s smooth cinema dissolve
export const VO_DELAY_SEC = 0.6; // Calm breath before narrator speaks each chapter
export const VO_DELAY_FRAMES = Math.round(VO_DELAY_SEC * FPS);

export type SceneTiming = {
  id: string;
  durationFrames: number;
  audioFile: string;
  cues: SubtitleCue[];
};

export const SCENES: Record<
  "intro" | "era1" | "era2" | "era3" | "era4" | "era5" | "closing",
  SceneTiming
> = {
  intro: {
    id: "intro",
    durationFrames: 348, // 11.6s (VO ends 9.90s)
    audioFile: "assets/audio/vo-scene-0.mp3",
    cues: [
      {
        startMs: 100,
        endMs: 4450,
        text: "Dua puluh tujuh tahun perjalanan teknologi informasi...",
      },
      {
        startMs: 4480,
        endMs: 9900,
        text: "mengiringi langkah Perumda Air Minum Tirta Sukapura, dari manual menuju layanan berbasis data.",
      },
    ],
  },
  era1: {
    id: "era-1-dos",
    durationFrames: 540, // 18.0s (VO ends 16.20s)
    audioFile: "assets/audio/vo-scene-1.mp3",
    cues: [
      {
        startMs: 100,
        endMs: 5780,
        text: "Semuanya bermula pada tahun 1999 hingga 2004.",
      },
      {
        startMs: 5817,
        endMs: 11100,
        text: "Di era komputer desktop dan sistem DOS, aplikasi keuangan dan billing awal,",
      },
      {
        startMs: 11120,
        endMs: 16200,
        text: "serta pencatatan aset tetap menjadi fondasi pertama komputerisasi perusahaan.",
      },
    ],
  },
  era2: {
    id: "era-2-online",
    durationFrames: 474, // 15.8s (VO ends 13.97s)
    audioFile: "assets/audio/vo-scene-2.mp3",
    cues: [
      {
        startMs: 100,
        endMs: 6010,
        text: "Memasuki 2011 dan 2012, jarak antar unit mulai dijembatani.",
      },
      {
        startMs: 6042,
        endMs: 10050,
        text: "Pembayaran tagihan terhubung secara daring bersama PT Pos,",
      },
      {
        startMs: 10070,
        endMs: 13980,
        text: "menandai lahirnya cikal bakal SIMPADU dan sewa server terpusat.",
      },
    ],
  },
  era3: {
    id: "era-3-web-mobile",
    durationFrames: 564, // 18.8s (VO ends 16.97s)
    audioFile: "assets/audio/vo-scene-3.mp3",
    cues: [
      {
        startMs: 100,
        endMs: 6870,
        text: "Lalu pada 2015 hingga 2021, terjadi pergeseran besar ke web dan mobile.",
      },
      {
        startMs: 6903,
        endMs: 12050,
        text: "CATER Apps untuk baca meter, kepegawaian, inventori, dan pengaduan online,",
      },
      {
        startMs: 12070,
        endMs: 16980,
        text: "website resmi, hingga Simpay hadir langsung di genggaman.",
      },
    ],
  },
  era4: {
    id: "era-4-gis",
    durationFrames: 504, // 16.8s (VO ends 14.99s)
    audioFile: "assets/audio/vo-scene-4.mp3",
    cues: [
      {
        startMs: 100,
        endMs: 6550,
        text: "Di rentang 2023 sampai 2025, fokus bergeser ke kedalaman data.",
      },
      {
        startMs: 6583,
        endMs: 10800,
        text: "Database dirapikan, sistem billing disempurnakan,",
      },
      {
        startMs: 10820,
        endMs: 14990,
        text: "dan purwarupa pemetaan jaringan pipa berbasis GIS mulai dibangun.",
      },
    ],
  },
  era5: {
    id: "era-5-iot",
    durationFrames: 462, // 15.4s (VO ends 13.56s)
    audioFile: "assets/audio/vo-scene-5.mp3",
    cues: [
      {
        startMs: 100,
        endMs: 6010,
        text: "Kini di tahun 2026, seluruh aliran informasi menyatu secara real-time.",
      },
      {
        startMs: 6042,
        endMs: 9900,
        text: "Data logger IoT memantau tekanan dan debit air,",
      },
      {
        startMs: 9920,
        endMs: 13560,
        text: "ditopang infrastruktur hybrid dan Command Center empat layar.",
      },
    ],
  },
  closing: {
    id: "closing",
    durationFrames: 450, // 15.0s (VO ends 11.95s, generous final hold)
    audioFile: "assets/audio/vo-scene-6.mp3",
    cues: [
      {
        startMs: 100,
        endMs: 5880,
        text: "Inilah pijakan menuju Master Plan IT 2027 hingga 2030.",
      },
      {
        startMs: 5914,
        endMs: 11950,
        text: "Perumda Air Minum Tirta Sukapura, melangkah pasti mewujudkan Smart Water Utility.",
      },
    ],
  },
};

export const SCENE_ORDER = [
  SCENES.intro,
  SCENES.era1,
  SCENES.era2,
  SCENES.era3,
  SCENES.era4,
  SCENES.era5,
  SCENES.closing,
] as const;

export const TOTAL_DURATION_FRAMES =
  SCENE_ORDER.reduce((sum, s) => sum + s.durationFrames, 0) -
  (SCENE_ORDER.length - 1) * TRANSITION_FRAMES;
