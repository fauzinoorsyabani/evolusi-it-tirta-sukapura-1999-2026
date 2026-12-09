import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CinemaSubtitle,
  EditorialHeader,
  FadeSettle,
  FilmGrain,
  HairlineRule,
  RevealMask,
} from "../components/FilmPrimitives";
import { SCENES, VO_DELAY_SEC } from "../data/timeline";
import { FONTS } from "../design/fonts";
import { FRAME, INK, PAPER } from "../design/tokens";

const TERMINAL_LINES = [
  { text: "MS-DOS Version 6.22 — TIRTA SUKAPURA", startSec: 1.0, muted: true },
  { text: "C:\\ARSIP> dir /w sistem_awal", startSec: 2.0, muted: false },
  { text: " ", startSec: 2.8, muted: true },
  { text: "[1999]  AP_KEU.EXE       APLIKASI KEUANGAN", startSec: 6.2, muted: false },
  { text: "        Platform: DOS / Desktop Lokal", startSec: 7.0, muted: true },
  { text: " ", startSec: 7.6, muted: true },
  { text: "[2000]  BILLING.EXE      REKENING AIR AWAL", startSec: 8.6, muted: false },
  { text: "        Platform: DOS Command Console", startSec: 9.4, muted: true },
  { text: " ", startSec: 10.0, muted: true },
  { text: "[2004]  FIXASSET.EXE     INVENTARIS ASET TETAP", startSec: 11.4, muted: false },
  { text: "        Platform: Aplikasi Desktop Unit", startSec: 12.2, muted: true },
  { text: " ", startSec: 13.0, muted: true },
  { text: "STATUS: FONDASI LOKAL AKTIF (OFFLINE)", startSec: 13.8, muted: false },
];

const LEDGER_ROWS = [
  {
    year: "1999",
    system: "Aplikasi Keuangan",
    note: "Pencatatan pembukuan awal perusahaan",
    platform: "DOS / Desktop",
    delaySec: 6.0,
  },
  {
    year: "2000",
    system: "Billing System Awal",
    note: "Pengolahan rekening pelanggan berbasis teks",
    platform: "DOS",
    delaySec: 8.4,
  },
  {
    year: "2004",
    system: "Billing & Fixed Asset",
    note: "Pencatatan aset tetap & penagihan unit kerja",
    platform: "Desktop",
    delaySec: 11.2,
  },
];

const DosArchivalPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Outer archival matte border — flat solid */}
      <div
        style={{
          flex: 1,
          backgroundColor: PAPER.surface,
          border: `1px solid ${PAPER.rule}`,
          padding: 26,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Flat dark phosphor CRT plate */}
        <div
          style={{
            flex: 1,
            backgroundColor: PAPER.plateDark,
            border: "1px solid #262E28",
            padding: "36px 38px",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Very subtle horizontal CRT scanlines (flat lines, zero glow) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)",
              pointerEvents: "none",
            }}
          />

          {/* Top tiny plate strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONTS.mono,
              fontSize: 12,
              letterSpacing: "0.14em",
              color: "#6C8470",
              borderBottom: "1px solid #243027",
              paddingBottom: 12,
              marginBottom: 20,
            }}
          >
            <span>TERMINAL ARSIP · 80×25</span>
            <span>UNIT LOKAL</span>
          </div>

          {/* Typed lines */}
          <div
            style={{
              flex: 1,
              fontFamily: FONTS.mono,
              fontSize: 17,
              lineHeight: 1.72,
              whiteSpace: "pre",
            }}
          >
            {TERMINAL_LINES.map((line, i) => {
              if (t < line.startSec) return null;
              const elapsed = t - line.startSec;
              const chars = Math.min(
                line.text.length,
                Math.floor(elapsed * 42) + 1,
              );
              const visible = line.text.slice(0, chars);
              return (
                <div
                  key={i}
                  style={{
                    color: line.muted ? "#728C77" : INK.phosphor,
                    fontWeight: line.muted ? 400 : 500,
                    minHeight: 16,
                  }}
                >
                  {visible}
                </div>
              );
            })}

            <div style={{ color: INK.phosphor, marginTop: 10 }}>
              {"C:\\ARSIP> "}
              <span
                style={{
                  display: "inline-block",
                  width: 10,
                  height: 18,
                  backgroundColor: INK.phosphor,
                  verticalAlign: "middle",
                  opacity: cursorOn ? 0.9 : 0,
                }}
              />
            </div>
          </div>

          {/* Bottom disk indicator */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONTS.mono,
              fontSize: 11,
              letterSpacing: "0.12em",
              color: "#556858",
              borderTop: "1px solid #243027",
              paddingTop: 12,
            }}
          >
            <span>DISK 3.5&quot; · 1.44 MB</span>
            <span>NO NETWORK ADAPTER</span>
          </div>
        </div>
      </div>

      {/* Museum plate caption */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 14,
          fontFamily: FONTS.mono,
          fontSize: 12,
          letterSpacing: "0.1em",
          color: PAPER.inkFaint,
          textTransform: "uppercase",
        }}
      >
        <span>FIG. 01 — REKONSTRUKSI ANTARMUKA DOS &amp; DESKTOP</span>
        <span>1999—2004</span>
      </div>
    </div>
  );
};

export const Scene1Dos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const driftScale = interpolate(frame, [0, durationInFrames], [1, 1.018], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${driftScale}` }}>
        <EditorialHeader
          theme="paper"
          chapterCode="BABAK I"
          chapterTitle="FONDASI KOMPUTERISASI"
          years="1999 – 2004"
          stepIndex={1}
        />

        {/* Editorial Split Screen: Left Archival Plate / Right Swiss Ledger */}
        <div
          style={{
            position: "absolute",
            top: FRAME.contentTop,
            left: FRAME.marginX,
            right: FRAME.marginX,
            bottom: 126,
            display: "flex",
            gap: 72,
            alignItems: "stretch",
          }}
        >
          {/* Left 45%: Archival CRT Plate */}
          <FadeSettle
            delaySec={0.25}
            durationSec={0.95}
            distancePx={14}
            style={{ width: "45%", flexShrink: 0, display: "flex", flexDirection: "column" }}
          >
            <DosArchivalPlate />
          </FadeSettle>

          {/* Right 55%: Book/Editorial Typography & Ledger */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              paddingTop: 6,
            }}
          >
            <div>
              <FadeSettle delaySec={0.2} durationSec={0.7}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    letterSpacing: "0.16em",
                    color: PAPER.accent,
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  ERA KOMPUTER DESKTOP LOKAL
                </div>
              </FadeSettle>

              <RevealMask delaySec={0.3} durationSec={0.9}>
                <div
                  style={{
                    fontFamily: FONTS.serif,
                    fontSize: 108,
                    lineHeight: 0.94,
                    fontWeight: 400,
                    letterSpacing: "-0.03em",
                    color: PAPER.ink,
                  }}
                >
                  1999—2004
                </div>
              </RevealMask>

              <RevealMask delaySec={0.5} durationSec={0.85}>
                <h2
                  style={{
                    margin: "18px 0 0 0",
                    fontFamily: FONTS.serif,
                    fontStyle: "italic",
                    fontSize: 38,
                    lineHeight: 1.24,
                    fontWeight: 400,
                    color: PAPER.inkBody,
                  }}
                >
                  Fondasi pertama sistem DOS dan aplikasi desktop.
                </h2>
              </RevealMask>

              <FadeSettle delaySec={0.8} durationSec={0.75}>
                <p
                  style={{
                    margin: "16px 0 0 0",
                    fontFamily: FONTS.sans,
                    fontSize: 18,
                    lineHeight: 1.6,
                    color: PAPER.inkMuted,
                    maxWidth: 680,
                  }}
                >
                  <strong style={{ color: PAPER.ink, fontWeight: 600 }}>
                    Konteks Global:
                  </strong>{" "}
                  Transisi Y2K, monitor CRT, dan awal komputerisasi perkantoran
                  yang berjalan mandiri di setiap mesin.
                </p>
              </FadeSettle>
            </div>

            {/* Swiss hairline ledger table */}
            <div style={{ marginTop: 28 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "92px 1fr 170px",
                  paddingBottom: 10,
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  color: PAPER.inkFaint,
                  textTransform: "uppercase",
                }}
              >
                <span>TAHUN</span>
                <span>TONGGAK SISTEM</span>
                <span style={{ textAlign: "right" }}>PLATFORM</span>
              </div>
              <HairlineRule
                color={PAPER.ruleStrong}
                thickness={1.5}
                delaySec={0.6}
                durationSec={0.8}
              />

              {LEDGER_ROWS.map((row) => {
                const rowFocus = interpolate(
                  t,
                  [row.delaySec - 0.45, row.delaySec + 0.45],
                  [0.3, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );
                return (
                  <div
                    key={row.year}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "92px 1fr 170px",
                      alignItems: "baseline",
                      padding: "22px 0",
                      borderBottom: `1px solid ${PAPER.rule}`,
                      gap: 12,
                      opacity: rowFocus,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.serif,
                        fontSize: 28,
                        fontWeight: 500,
                        color: PAPER.accent,
                      }}
                    >
                      {row.year}
                    </span>
                    <div>
                      <div
                        style={{
                          fontFamily: FONTS.sans,
                          fontSize: 22,
                          fontWeight: 600,
                          color: PAPER.ink,
                        }}
                      >
                        {row.system}
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.sans,
                          fontSize: 16,
                          color: PAPER.inkMuted,
                          marginTop: 4,
                        }}
                      >
                        {row.note}
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: PAPER.inkBody,
                        textAlign: "right",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {row.platform}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Quiet flow shift bar */}
            <FadeSettle delaySec={1.4} durationSec={0.8}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  paddingTop: 18,
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  color: PAPER.inkBody,
                  textTransform: "uppercase",
                }}
              >
                <span style={{ color: PAPER.inkFaint }}>ALUR</span>
                <span>Pencatatan Manual</span>
                <span style={{ color: PAPER.accent, fontWeight: 600 }}>────→</span>
                <span style={{ fontWeight: 600, color: PAPER.ink }}>
                  Komputerisasi Lokal DOS &amp; Desktop
                </span>
              </div>
            </FadeSettle>
          </div>
        </div>
      </AbsoluteFill>

      <CinemaSubtitle
        cues={SCENES.era1.cues}
        voDelaySec={VO_DELAY_SEC}
        theme="paper"
      />
      <FilmGrain theme="paper" />
    </AbsoluteFill>
  );
};
