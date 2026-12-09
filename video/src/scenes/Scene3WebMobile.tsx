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
import { EASE, FRAME, PAPER } from "../design/tokens";

type ChronologyCol = {
  year: string;
  platform: string;
  headline: string;
  items: string[];
  activateSec: number;
  icon: "web" | "box" | "globe" | "phone";
};

const COLUMNS: ChronologyCol[] = [
  {
    year: "2015",
    platform: "WEB & MOBILE",
    headline: "Migrasi Lintas Perangkat",
    items: [
      "Billing System (Web Base)",
      "CATER Apps — Catat Meter Mobile",
      "Monitoring Baca Meter",
      "Absensi & Kepegawaian",
    ],
    activateSec: 1.5,
    icon: "web",
  },
  {
    year: "2016",
    platform: "WEB BASE",
    headline: "Inventori Barang",
    items: [
      "Pencatatan stok & distribusi barang",
      "Akses browser tanpa instalasi lokal",
    ],
    activateSec: 8.2,
    icon: "box",
  },
  {
    year: "2019",
    platform: "WEB & SERVER",
    headline: "Layanan Publik Daring",
    items: [
      "Sistem Pengaduan Online",
      "Sambungan Langganan",
      "Website Resmi Perusahaan",
      "Migrasi Server",
    ],
    activateSec: 10.6,
    icon: "globe",
  },
  {
    year: "2021",
    platform: "MOBILE FIELD",
    headline: "Mobilitas Lapangan",
    items: [
      "Layanan Door-to-Door",
      "Aplikasi Simpay Mobile",
    ],
    activateSec: 13.4,
    icon: "phone",
  },
];

const MinimalGlyph: React.FC<{ icon: ChronologyCol["icon"]; color: string }> = ({
  icon,
  color,
}) => (
  <svg width={32} height={32} viewBox="0 0 32 32" fill="none">
    {icon === "web" && (
      <>
        <rect x={3} y={6} width={26} height={20} stroke={color} strokeWidth={1.5} />
        <line x1={3} y1={12} x2={29} y2={12} stroke={color} strokeWidth={1.5} />
        <line x1={12} y1={12} x2={12} y2={26} stroke={color} strokeWidth={1.2} />
      </>
    )}
    {icon === "box" && (
      <>
        <polygon points="16,4 28,10 28,22 16,28 4,22 4,10" stroke={color} strokeWidth={1.5} />
        <polyline points="4,10 16,16 28,10" stroke={color} strokeWidth={1.3} />
        <line x1={16} y1={16} x2={16} y2={28} stroke={color} strokeWidth={1.3} />
      </>
    )}
    {icon === "globe" && (
      <>
        <circle cx={16} cy={16} r={12} stroke={color} strokeWidth={1.5} />
        <ellipse cx={16} cy={16} rx={5.5} ry={12} stroke={color} strokeWidth={1.2} />
        <line x1={4} y1={16} x2={28} y2={16} stroke={color} strokeWidth={1.2} />
      </>
    )}
    {icon === "phone" && (
      <>
        <rect x={9} y={3} width={14} height={26} rx={2} stroke={color} strokeWidth={1.5} />
        <line x1={13} y1={24} x2={19} y2={24} stroke={color} strokeWidth={1.5} />
        <line x1={9} y1={8} x2={23} y2={8} stroke={color} strokeWidth={1.1} />
      </>
    )}
  </svg>
);

export const Scene3WebMobile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const driftScale = interpolate(frame, [0, durationInFrames], [1, 1.016], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Timeline rail draws progressively from 2015 to 2021 synced with narration
  const railProgress = interpolate(frame, [0.9 * fps, 14.2 * fps], [0.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER.bgAlt, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${driftScale}` }}>
        <EditorialHeader
          theme="paper"
          chapterCode="BABAK III"
          chapterTitle="MIGRASI WEB & MOBILE"
          years="2015 – 2021"
          stepIndex={3}
        />

        <div
          style={{
            position: "absolute",
            top: FRAME.contentTop,
            left: FRAME.marginX,
            right: FRAME.marginX,
            bottom: 122,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top editorial title band */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 48,
            }}
          >
            <div>
              <FadeSettle delaySec={0.2} durationSec={0.65}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    letterSpacing: "0.16em",
                    color: PAPER.accent,
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  KONTEKS GLOBAL · ERA 4G, BROWSER &amp; MOBILE-FIRST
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
                    color: PAPER.ink,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Hadir di browser{" "}
                  <span style={{ fontStyle: "italic", color: PAPER.inkMuted }}>
                    dan genggaman.
                  </span>
                </h2>
              </RevealMask>
            </div>

            <RevealMask delaySec={0.45} durationSec={0.9}>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 96,
                  lineHeight: 0.9,
                  fontWeight: 400,
                  letterSpacing: "-0.03em",
                  color: PAPER.ink,
                }}
              >
                2015—21
              </div>
            </RevealMask>
          </div>

          {/* Center: Shared horizontal rail + 4 vertical architectural columns */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 42 }}>
            {/* Rail line */}
            <div style={{ position: "relative", height: 22, display: "flex", alignItems: "center" }}>
              <div
                style={{
                  width: "100%",
                  height: 1,
                  backgroundColor: PAPER.rule,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  width: "100%",
                  height: 2.5,
                  backgroundColor: PAPER.accent,
                  transformOrigin: "left center",
                  scale: `${railProgress} 1`,
                }}
              />
            </div>

            {/* 4 equal editorial columns */}
            <div
              style={{
                flex: 1,
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                marginTop: 8,
              }}
            >
              {COLUMNS.map((col, idx) => {
                // Always lightly visible as archival skeleton, illuminates cleanly when reached
                const focus = interpolate(
                  t,
                  [col.activateSec - 0.5, col.activateSec + 0.5],
                  [0.28, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );
                const yShift = interpolate(
                  t,
                  [col.activateSec - 0.5, col.activateSec + 0.6],
                  [14, 0],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE.editorial,
                  },
                );
                const isReached = t >= col.activateSec;

                return (
                  <div
                    key={col.year}
                    style={{
                      borderLeft: idx === 0 ? "none" : `1px solid ${PAPER.rule}`,
                      paddingLeft: idx === 0 ? 0 : 34,
                      paddingRight: idx === 3 ? 0 : 28,
                      paddingTop: 18,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      position: "relative",
                      opacity: focus,
                      translate: `0px ${yShift}px`,
                    }}
                  >
                    {/* Tick square connecting to the horizontal rail */}
                    <div
                      style={{
                        position: "absolute",
                        top: -24,
                        left: idx === 0 ? 0 : 34,
                        width: 10,
                        height: 10,
                        backgroundColor: isReached ? PAPER.accent : PAPER.rule,
                      }}
                    />

                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 18,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 12,
                            letterSpacing: "0.14em",
                            color: isReached ? PAPER.accent : PAPER.inkFaint,
                            fontWeight: 600,
                          }}
                        >
                          {col.platform}
                        </span>
                        <MinimalGlyph
                          icon={col.icon}
                          color={isReached ? PAPER.ink : PAPER.inkFaint}
                        />
                      </div>

                      <div
                        style={{
                          fontFamily: FONTS.serif,
                          fontSize: 66,
                          lineHeight: 0.95,
                          fontWeight: 400,
                          color: PAPER.ink,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {col.year}
                      </div>

                      <div
                        style={{
                          fontFamily: FONTS.sans,
                          fontSize: 21,
                          fontWeight: 600,
                          color: PAPER.ink,
                          marginTop: 16,
                          paddingBottom: 14,
                          borderBottom: `1px solid ${PAPER.rule}`,
                        }}
                      >
                        {col.headline}
                      </div>

                      <ul
                        style={{
                          listStyle: "none",
                          padding: 0,
                          margin: "16px 0 0 0",
                          display: "flex",
                          flexDirection: "column",
                          gap: 11,
                        }}
                      >
                        {col.items.map((txt) => (
                          <li
                            key={txt}
                            style={{
                              fontFamily: FONTS.sans,
                              fontSize: 17,
                              lineHeight: 1.4,
                              color: PAPER.inkBody,
                              display: "flex",
                              gap: 10,
                            }}
                          >
                            <span style={{ color: PAPER.accent }}>—</span>
                            <span>{txt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 11,
                        letterSpacing: "0.12em",
                        color: PAPER.inkFaint,
                        paddingBottom: 12,
                      }}
                    >
                      0{idx + 1} / 04
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom architectural shift strip */}
          <div>
            <HairlineRule color={PAPER.ruleStrong} delaySec={0.6} durationSec={0.8} />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: 14,
                fontFamily: FONTS.mono,
                fontSize: 13,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16, color: PAPER.inkBody }}>
                <span style={{ color: PAPER.inkFaint }}>ALUR</span>
                <span>Instalasi Desktop per Unit</span>
                <span style={{ color: PAPER.accent, fontWeight: 600 }}>────→</span>
                <span style={{ color: PAPER.ink, fontWeight: 600 }}>
                  Web Lintas Perangkat &amp; Aplikasi Petugas Lapangan
                </span>
              </div>
              <span style={{ color: PAPER.inkFaint }}>
                WWW.PERUMDAAIRMINUMTIRTASUKAPURA.COM
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <CinemaSubtitle
        cues={SCENES.era3.cues}
        voDelaySec={VO_DELAY_SEC}
        theme="paper"
      />
      <FilmGrain theme="paper" />
    </AbsoluteFill>
  );
};
