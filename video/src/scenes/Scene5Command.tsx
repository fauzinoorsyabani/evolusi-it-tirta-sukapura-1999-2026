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
import { EASE, FRAME, INK } from "../design/tokens";

const BILLING_BARS = [46, 52, 49, 58, 63, 61, 68, 72, 70, 79, 84, 88];

const MonitorWall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Build crisp animated telemetry curve for Screen 1 (IoT pressure)
  const wavePoints: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const x = 18 + i * 10.6;
    const phase = i * 0.35 - t * 1.1;
    const y = 78 - Math.sin(phase) * 14 - Math.cos(phase * 0.55) * 6;
    wavePoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const barGrow = interpolate(frame, [2.0 * fps, 4.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  const monitorFrameStyle: React.CSSProperties = {
    backgroundColor: "#121721",
    border: "1px solid #2A3344",
    padding: "22px 24px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: 356,
  };

  const labelStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: "0.14em",
    color: INK.textMuted,
    borderBottom: `1px solid ${INK.rule}`,
    paddingBottom: 10,
  };

  return (
    <div
      style={{
        backgroundColor: "#090B10",
        border: `1px solid ${INK.rule}`,
        padding: 16,
      }}
    >
      {/* 4-Screen Horizontal Broadcast Control Room Wall */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
        }}
      >
        {/* Screen 01: IoT Data Logger */}
        <FadeSettle delaySec={0.5} durationSec={0.8} distancePx={10}>
          <div style={monitorFrameStyle}>
            <div style={labelStyle}>
              <span style={{ color: INK.accent }}>LAYAR 01</span>
              <span>IoT TELEMETRI</span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 15,
                  color: INK.textMuted,
                }}
              >
                Tekanan &amp; Aliran Pipa
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                  marginTop: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.serif,
                    fontSize: 44,
                    color: INK.text,
                    lineHeight: 1,
                  }}
                >
                  4.2
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    color: INK.accent,
                  }}
                >
                  BAR · NORMAL
                </span>
              </div>
            </div>

            <svg viewBox="0 0 375 125" width="100%" height={125}>
              <line x1={18} y1={35} x2={358} y2={35} stroke="#1E2736" strokeWidth={1} />
              <line x1={18} y1={75} x2={358} y2={75} stroke="#1E2736" strokeWidth={1} strokeDasharray="3 4" />
              <line x1={18} y1={110} x2={358} y2={110} stroke="#1E2736" strokeWidth={1} />
              <polyline
                points={wavePoints.join(" ")}
                fill="none"
                stroke={INK.accent}
                strokeWidth={2}
              />
            </svg>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: INK.textFaint,
              }}
            >
              <span>DATA LOGGER</span>
              <span>FLOW &amp; PRESSURE</span>
            </div>
          </div>
        </FadeSettle>

        {/* Screen 02: Pendapatan Air / Billing */}
        <FadeSettle delaySec={0.85} durationSec={0.8} distancePx={10}>
          <div style={monitorFrameStyle}>
            <div style={labelStyle}>
              <span style={{ color: INK.accent }}>LAYAR 02</span>
              <span>PENDAPATAN AIR</span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 15,
                  color: INK.textMuted,
                }}
              >
                Pemantauan Billing
              </div>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 38,
                  color: INK.text,
                  lineHeight: 1.08,
                  marginTop: 6,
                }}
              >
                Real-Time
              </div>
            </div>

            <svg viewBox="0 0 375 125" width="100%" height={125}>
              <line x1={12} y1={112} x2={362} y2={112} stroke="#262E3E" strokeWidth={1} />
              {BILLING_BARS.map((val, i) => {
                const h = val * barGrow;
                const isLast = i >= 10;
                return (
                  <rect
                    key={i}
                    x={18 + i * 28.5}
                    y={112 - h}
                    width={17}
                    height={h}
                    fill={isLast ? INK.accent : "#3B465B"}
                  />
                );
              })}
            </svg>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: INK.textFaint,
              }}
            >
              <span>PERIODE BULANAN</span>
              <span>SIMPADU</span>
            </div>
          </div>
        </FadeSettle>

        {/* Screen 03: Peta Jaringan GIS */}
        <FadeSettle delaySec={1.2} durationSec={0.8} distancePx={10}>
          <div style={monitorFrameStyle}>
            <div style={labelStyle}>
              <span style={{ color: INK.accent }}>LAYAR 03</span>
              <span>PETA GIS</span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 15,
                  color: INK.textMuted,
                }}
              >
                Jaringan Perpipaan
              </div>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 38,
                  color: INK.text,
                  lineHeight: 1.08,
                  marginTop: 6,
                }}
              >
                Spasial Aktif
              </div>
            </div>

            <svg viewBox="0 0 375 125" width="100%" height={125}>
              <rect x={8} y={6} width={359} height={112} fill="#0D131E" stroke="#1E2736" />
              {[90, 180, 270].map((gx) => (
                <line key={gx} x1={gx} y1={6} x2={gx} y2={118} stroke="#192232" strokeWidth={0.8} />
              ))}
              <line x1={8} y1={62} x2={367} y2={62} stroke="#192232" strokeWidth={0.8} />
              <polyline
                points="34,82 110,48 192,66 270,36 340,68"
                fill="none"
                stroke={INK.accent}
                strokeWidth={2}
              />
              <polyline
                points="110,48 148,98 242,92"
                fill="none"
                stroke={INK.stone}
                strokeWidth={1.3}
              />
              {[
                [34, 82],
                [110, 48],
                [192, 66],
                [270, 36],
                [340, 68],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r={3.5} fill={INK.text} />
              ))}
            </svg>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: INK.textFaint,
              }}
            >
              <span>SEKTOR &amp; CABANG</span>
              <span>TASIKMALAYA</span>
            </div>
          </div>
        </FadeSettle>

        {/* Screen 04: Absensi & SDM */}
        <FadeSettle delaySec={1.55} durationSec={0.8} distancePx={10}>
          <div style={monitorFrameStyle}>
            <div style={labelStyle}>
              <span style={{ color: INK.accent }}>LAYAR 04</span>
              <span>ABSENSI &amp; SDM</span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 15,
                  color: INK.textMuted,
                }}
              >
                Kesiapan Unit Kerja
              </div>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 38,
                  color: INK.text,
                  lineHeight: 1.08,
                  marginTop: 6,
                }}
              >
                Terpantau
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: "8px 0" }}>
              {[
                { name: "PUSAT", pct: 92 },
                { name: "PRODUKSI", pct: 88 },
                { name: "CABANG", pct: 84 },
              ].map((u) => (
                <div key={u.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      color: INK.textMuted,
                      marginBottom: 5,
                    }}
                  >
                    <span>{u.name}</span>
                    <span>AKTIF</span>
                  </div>
                  <div style={{ height: 6, backgroundColor: "#1E2736", width: "100%" }}>
                    <div
                      style={{
                        height: 6,
                        width: `${u.pct * barGrow}%`,
                        backgroundColor: u.name === "PUSAT" ? INK.accent : INK.stone,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: INK.textFaint,
              }}
            >
              <span>PRESENSI UNIT</span>
              <span>SIMPEG</span>
            </div>
          </div>
        </FadeSettle>
      </div>
    </div>
  );
};

export const Scene5Command: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const col1 = interpolate(t, [5.0, 5.9], [0.36, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const col2 = interpolate(t, [7.0, 7.9], [0.36, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const col3 = interpolate(t, [8.9, 9.8], [0.36, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const driftScale = interpolate(frame, [0, durationInFrames], [1, 1.016], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: INK.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${driftScale}` }}>
        <EditorialHeader
          theme="ink"
          chapterCode="BABAK V"
          chapterTitle="IOT & COMMAND CENTER"
          years="2026"
          stepIndex={5}
        />

        <div
          style={{
            position: "absolute",
            top: FRAME.contentTop,
            left: FRAME.marginX,
            right: FRAME.marginX,
            bottom: 140,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div>
              <FadeSettle delaySec={0.2} durationSec={0.65}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    letterSpacing: "0.16em",
                    color: INK.accent,
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  PUSAT PEMANTAUAN TERPADU · 4 LAYAR
                </div>
              </FadeSettle>
              <RevealMask delaySec={0.3} durationSec={0.9}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: FONTS.serif,
                    fontSize: 64,
                    lineHeight: 1.04,
                    fontWeight: 400,
                    color: INK.text,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Kendali operasional{" "}
                  <span style={{ fontStyle: "italic", color: INK.stone }}>
                    real-time.
                  </span>
                </h2>
              </RevealMask>
            </div>

            <RevealMask delaySec={0.4} durationSec={0.9}>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 108,
                  lineHeight: 0.86,
                  fontWeight: 400,
                  letterSpacing: "-0.03em",
                  color: INK.text,
                }}
              >
                2026
              </div>
            </RevealMask>
          </div>

          {/* 4-Screen Command Center Wall */}
          <MonitorWall />

          {/* Bottom 3-column architectural summary */}
          <div>
            <HairlineRule color={INK.rule} delaySec={0.9} durationSec={0.8} />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                paddingTop: 18,
                gap: 40,
              }}
            >
              <div style={{ borderRight: `1px solid ${INK.rule}`, paddingRight: 30, opacity: col1 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: INK.accent, letterSpacing: "0.14em" }}>
                  01 · TELEMETRI LAPANGAN
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 600, color: INK.text, marginTop: 6 }}>
                  IoT Data Logger (Pressure &amp; Flow)
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 15, color: INK.textMuted, marginTop: 4 }}>
                  Pemantauan tekanan &amp; debit air untuk menekan kehilangan air (NRW).
                </div>
              </div>

              <div style={{ borderRight: `1px solid ${INK.rule}`, paddingRight: 30, opacity: col2 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: INK.accent, letterSpacing: "0.14em" }}>
                  02 · MODERNISASI MODUL
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 600, color: INK.text, marginTop: 6 }}>
                  Keuangan, Aset &amp; Pelanggan
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 15, color: INK.textMuted, marginTop: 4 }}>
                  Peta jalan pembaruan Finance Resource Management, inventori &amp; CRM.
                </div>
              </div>

              <div style={{ opacity: col3 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: INK.stone, letterSpacing: "0.14em" }}>
                  03 · INFRASTRUKTUR HYBRID
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 600, color: INK.text, marginTop: 6 }}>
                  Server Tasik + Cloud Terhubung
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 15, color: INK.textMuted, marginTop: 4 }}>
                  Menyatukan topologi jaringan kantor, VM, dan layanan cloud.
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <CinemaSubtitle
        cues={SCENES.era5.cues}
        voDelaySec={VO_DELAY_SEC}
        theme="ink"
      />
      <FilmGrain theme="ink" />
    </AbsoluteFill>
  );
};
