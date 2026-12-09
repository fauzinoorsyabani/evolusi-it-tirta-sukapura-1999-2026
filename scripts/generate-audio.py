#!/usr/bin/env python3
"""
Regenerate documentary audio assets for EvolusiIT1999-2026:
  1. Indonesian neural voice-over per scene (vo-scene-0..6.mp3 + .vtt + vo-timing.json) via edge-tts
  2. Minimalist felt-piano + low ambient stereo BGM (bgm.wav, 108s)
  3. Subtle film-breath transition SFX (sfx-transition.wav, 0.6s)

Usage:
  pip install edge-tts
  python scripts/generate-audio.py
"""
import asyncio
import json
import math
import os
import random
import struct
import wave

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "video", "public", "assets", "audio")
VOICE = "id-ID-ArdiNeural"
RATE = "-10%"
PITCH = "-2Hz"

SCENES = [
    (
        "vo-scene-0",
        "Dua puluh tujuh tahun perjalanan teknologi informasi... mengiringi langkah Perumda Air Minum Tirta Sukapura, dari pencatatan manual menuju layanan berbasis data.",
    ),
    (
        "vo-scene-1",
        "Semuanya bermula pada tahun 1999 hingga 2004. Di era komputer desktop dan sistem DOS, aplikasi keuangan, billing awal, serta pencatatan aset tetap menjadi fondasi pertama komputerisasi perusahaan.",
    ),
    (
        "vo-scene-2",
        "Memasuki 2011 dan 2012, jarak antar unit mulai dijembatani. Pembayaran tagihan terhubung secara daring bersama PT Pos, menandai lahirnya cikal bakal SIMPADU dan sewa server terpusat.",
    ),
    (
        "vo-scene-3",
        "Lalu pada 2015 hingga 2021, terjadi pergeseran besar ke web dan mobile. CATER Apps untuk baca meter, kepegawaian, inventori, pengaduan online, website resmi, hingga Simpay hadir langsung di genggaman.",
    ),
    (
        "vo-scene-4",
        "Di rentang 2023 sampai 2025, fokus bergeser ke kedalaman data. Database dirapikan, sistem billing disempurnakan, dan purwarupa pemetaan jaringan pipa berbasis GIS mulai dibangun.",
    ),
    (
        "vo-scene-5",
        "Kini di tahun 2026, seluruh aliran informasi menyatu secara real-time. Data logger IoT memantau tekanan dan debit air, ditopang infrastruktur hybrid dan Command Center empat layar.",
    ),
    (
        "vo-scene-6",
        "Inilah pijakan menuju Master Plan IT 2027 hingga 2030. Perumda Air Minum Tirta Sukapura, melangkah pasti mewujudkan Smart Water Utility.",
    ),
]


async def generate_voiceovers() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    meta = {}
    for key, text in SCENES:
        mp3_path = os.path.join(OUT_DIR, f"{key}.mp3")
        vtt_path = os.path.join(OUT_DIR, f"{key}.vtt")
        comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
        boundaries = []
        submaker = edge_tts.SubMaker()
        with open(mp3_path, "wb") as f:
            async for chunk in comm.stream():
                if chunk["type"] == "audio":
                    f.write(chunk["data"])
                elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
                    submaker.feed(chunk)
                    boundaries.append(
                        {
                            "type": chunk["type"],
                            "offsetMs": round(chunk["offset"] / 10000),
                            "durationMs": round(chunk["duration"] / 10000),
                            "text": chunk["text"],
                        }
                    )
        with open(vtt_path, "w", encoding="utf-8") as sf:
            sf.write(submaker.get_srt())
        end_ms = 0
        if boundaries:
            last = boundaries[-1]
            end_ms = last["offsetMs"] + last["durationMs"]
        meta[key] = {
            "file": f"assets/audio/{key}.mp3",
            "sizeBytes": os.path.getsize(mp3_path),
            "endMs": end_ms,
            "boundaries": boundaries,
        }
        print(f"VO {key}: {end_ms / 1000:.2f}s ({os.path.getsize(mp3_path)} bytes)")

    with open(os.path.join(OUT_DIR, "vo-timing.json"), "w", encoding="utf-8") as mf:
        json.dump(meta, mf, ensure_ascii=False, indent=2)


def generate_music_and_sfx() -> None:
    sr = 44100
    dur = 108.0
    n = int(sr * dur)
    random.seed(42)

    progression = [
        (146.83, 220.00, 293.66, 349.23, 440.00),  # Dm
        (174.61, 220.00, 261.63, 349.23, 523.25),  # F
        (116.54, 174.61, 233.08, 293.66, 349.23),  # Bbmaj7
        (130.81, 196.00, 261.63, 293.66, 392.00),  # Csus2
    ]

    buf_l = [0.0] * n
    buf_r = [0.0] * n
    bar_len = 6.0
    num_bars = int(dur / bar_len)

    for b in range(num_bars):
        chord = progression[b % len(progression)]
        t0 = b * bar_len
        i0 = int(t0 * sr)
        i1 = min(n, int((t0 + bar_len + 1.2) * sr))
        root, fifth, third = chord[0] * 0.5, chord[1] * 0.5, chord[3] * 0.5
        w_r = 2.0 * math.pi * root / sr
        w_f = 2.0 * math.pi * fifth / sr
        w_t = 2.0 * math.pi * third / sr
        span = i1 - i0
        for k in range(span):
            u = k / span
            env = (0.5 - 0.5 * math.cos(2.0 * math.pi * u)) ** 0.75
            s = (
                0.22 * math.sin(w_r * k)
                + 0.05 * math.sin(2.0 * w_r * k)
                + 0.14 * math.sin(w_f * k + 0.4)
                + 0.08 * math.sin(w_t * k + 1.1)
            ) * env
            idx = i0 + k
            buf_l[idx] += s * 0.92
            buf_r[idx] += s * 1.04

    for b in range(num_bars):
        chord = progression[b % len(progression)]
        for step, off in enumerate((0.0, 1.5, 3.0, 4.5)):
            if (b + step) % 5 == 4:
                continue
            freq = chord[(step + (b % 2)) % len(chord)]
            if step == 2 and b % 2 == 1:
                freq = chord[4]
            t_start = b * bar_len + off + (random.random() - 0.5) * 0.03
            if t_start < 0 or t_start >= dur - 3.0:
                continue
            i0 = int(t_start * sr)
            note_len = int(min(4.2, dur - t_start) * sr)
            amp = 0.15 if step == 0 else 0.095
            pan = 0.42 + 0.16 * (step / 3.0)
            gl = math.cos(pan * math.pi * 0.5) * amp
            gr = math.sin(pan * math.pi * 0.5) * amp
            w = 2.0 * math.pi * freq / sr
            atk = int(0.038 * sr)
            for k in range(note_len):
                t_loc = k / sr
                env = (k / atk) if k < atk else math.exp(-(t_loc - 0.038) * 1.15)
                h2 = math.exp(-t_loc * 2.8)
                h3 = math.exp(-t_loc * 5.2)
                v = (
                    0.80 * math.sin(w * k)
                    + 0.16 * h2 * math.sin(2.0 * w * k)
                    + 0.04 * h3 * math.sin(3.0 * w * k)
                ) * env
                idx = i0 + k
                buf_l[idx] += v * gl
                buf_r[idx] += v * gr

    lp_l = lp_r = 0.0
    alpha = 0.20
    out_bytes = bytearray(n * 4)
    for i in range(n):
        t = i / sr
        fade = 1.0
        if t < 2.2:
            fade = t / 2.2
        elif t > dur - 4.2:
            fade = max(0.0, (dur - t) / 4.2) ** 1.4
        air = (random.random() - 0.5) * 0.0014
        lp_l += alpha * ((buf_l[i] + air) - lp_l)
        lp_r += alpha * ((buf_r[i] + air) - lp_r)
        sl = max(-32767, min(32767, int(lp_l * fade * 22000)))
        sr_v = max(-32767, min(32767, int(lp_r * fade * 22000)))
        struct.pack_into("<hh", out_bytes, i * 4, sl, sr_v)

    bgm_path = os.path.join(OUT_DIR, "bgm.wav")
    with wave.open(bgm_path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(out_bytes)
    print(f"BGM: {bgm_path} ({os.path.getsize(bgm_path)} bytes)")

    # Film-breath transition SFX
    ds = 0.6
    ns = int(sr * ds)
    lp1 = lp2 = 0.0
    sfx_bytes = bytearray(ns * 4)
    for i in range(ns):
        t = i / sr
        u = t / ds
        env = math.sin(math.pi * u) ** 2.2
        noise = (random.random() - 0.5) * 2.0
        a = 0.03 + 0.06 * math.sin(math.pi * u)
        lp1 += a * (noise - lp1)
        lp2 += a * (lp1 - lp2)
        sub = 0.22 * math.sin(2.0 * math.pi * (82.0 - 18.0 * u) * t) * math.exp(-t * 6.5)
        v = (lp2 * 0.85 + sub) * env
        sv = max(-32767, min(32767, int(v * 9500)))
        struct.pack_into("<hh", sfx_bytes, i * 4, sv, sv)

    sfx_path = os.path.join(OUT_DIR, "sfx-transition.wav")
    with wave.open(sfx_path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(sfx_bytes)
    print(f"SFX: {sfx_path} ({os.path.getsize(sfx_path)} bytes)")


if __name__ == "__main__":
    asyncio.run(generate_voiceovers())
    generate_music_and_sfx()
