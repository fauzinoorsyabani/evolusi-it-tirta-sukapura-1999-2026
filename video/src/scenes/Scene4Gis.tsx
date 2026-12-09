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

const STAGES = [
  {
    year: "2023",
    title: "Perapihan Sistem & Database",
    detail: "Penataan ulang struktur tabel & penyempurnaan billing core.",
    tag: "KONSOLIDASI DATA",
    activateSec: 2.2,
  },
  {
    year: "2024",
    title: "Purwarupa GIS & Integrasi Billing",
    detail: "Pemetaan jaringan perpipaan dan pelanggan (join development).",
    tag: "SPASIAL · GIS",
    activateSec: 10.2,
  },
  {
    year: "2025",
    title: "Integrasi Lintas Sistem",
    detail: "Penyelarasan billing, absensi kepegawaian & inventori sesuai SOTK.",
    tag: "TAHAP INTEGRASI",
    activateSec: 12.2,
  },
];

const GisBlueprintPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mainPipeDraw = interpolate(frame, [1.2 * fps, 7.5 * fps], [920, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  const branchDraw = interpolate(frame, [5.5 * fps, 11.5 * fps], [620, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  const contourOpacity = interpolate(frame, [0.4 * fps, 2.2 * fps], [0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nodesOpacity = interpolate(frame, [7.8 * fps, 10.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          flex: 1,
          backgroundColor: "#0C121D",
          border: `1px solid ${INK.rule}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top coordinate frame header */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 26,
            right: 26,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONTS.mono,
            fontSize: 11,
            letterSpacing: "0.14em",
            color: INK.textFaint,
            zIndex: 2,
          }}
        >
          <span>7°21&apos;S · 108°06&apos;E — KAB. TASIKMALAYA</span>
          <span>PROYEKSI ORTOGRAFIK · GIS LAYER</span>
        </div>

        <svg
          viewBox="0 0 980 680"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Precision drafting grid */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={(i + 1) * 80}
              y1={0}
              x2={(i + 1) * 80}
              y2={680}
              stroke="#1A2436"
              strokeWidth={1}
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1={0}
              y1={(i + 1) * 80}
              x2={980}
              y2={(i + 1) * 80}
              stroke="#1A2436"
              strokeWidth={1}
            />
          ))}

          {/* Topographic elevation contours (fine editorial curves) */}
          <g opacity={contourOpacity} fill="none" stroke="#223047" strokeWidth={1.1}>
            <path d="M -40 160 C 160 120, 290 210, 470 185 C 660 160, 770 80, 1020 130" />
            <path d="M -40 245 C 180 210, 320 305, 510 270 C 700 235, 810 175, 1020 220" />
            <path d="M -40 340 C 150 325, 340 415, 550 365 C 740 320, 840 275, 1020 315" />
            <path d="M -40 450 C 200 420, 370 500, 610 460 C 770 432, 870 390, 1020 430" />
            <path d="M -40 545 C 230 530, 420 590, 670 555 C 830 532, 910 510, 1020 535" />
            <ellipse cx={250} cy={220} rx={135} ry={66} />
            <ellipse cx={250} cy={220} rx={78} ry={36} />
            <ellipse cx={740} cy={430} rx={155} ry={82} />
          </g>

          {/* Main water distribution trunk pipeline */}
          <path
            d="M 115 220 L 250 220 L 390 295 L 575 295 L 705 390 L 855 390"
            fill="none"
            stroke={INK.accent}
            strokeWidth={3}
            strokeDasharray={920}
            strokeDashoffset={mainPipeDraw}
          />

          {/* Secondary distribution branches */}
          <g
            fill="none"
            stroke={INK.stone}
            strokeWidth={1.6}
            strokeDasharray={620}
            strokeDashoffset={branchDraw}
            opacity={0.85}
          >
            <path d="M 250 220 L 250 118 L 440 118" />
            <path d="M 390 295 L 390 470 L 220 515" />
            <path d="M 575 295 L 620 185 L 820 185" />
            <path d="M 705 390 L 660 530 L 825 530" />
          </g>

          {/* Service zone bounding box (dashed) */}
          <rect
            x={330}
            y={235}
            width={305}
            height={130}
            fill="none"
            stroke={INK.accent}
            strokeWidth={1}
            strokeDasharray="5 5"
            opacity={nodesOpacity * 0.55}
          />

          {/* Nodes & architectural labels */}
          <g opacity={nodesOpacity}>
            {[
              { x: 115, y: 220, code: "IPA-01", label: "SUMBER AIR BAKU", primary: true, dx: 0 },
              { x: 250, y: 220, code: "RES-A", label: "RESERVOIR UTAMA", primary: true, dx: 0 },
              { x: 390, y: 295, code: "ZONA-01", label: "SINGAPARNA", primary: true, dx: 54 },
              { x: 575, y: 295, code: "DB-CORE", label: "SINKRON BILLING", primary: true, dx: -12 },
              { x: 705, y: 390, code: "ZONA-02", label: "CABANG UNIT", primary: false, dx: 48 },
              { x: 855, y: 390, code: "SR-END", label: "PELANGGAN", primary: false, dx: 0 },
              { x: 440, y: 118, code: "V-04", label: "VALVE UTARA", primary: false, dx: 0 },
              { x: 820, y: 185, code: "V-07", label: "JARINGAN TIMUR", primary: false, dx: 0 },
              { x: 220, y: 515, code: "V-11", label: "JARINGAN SELATAN", primary: false, dx: 0 },
              { x: 825, y: 530, code: "V-14", label: "WILAYAH BARAT", primary: false, dx: 0 },
            ].map((pt) => (
              <g key={pt.code}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.primary ? 11 : 7}
                  fill="#0C121D"
                  stroke={pt.primary ? INK.accent : INK.stone}
                  strokeWidth={1.6}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.primary ? 3.5 : 2.2}
                  fill={pt.primary ? INK.text : INK.stone}
                />
                <text
                  x={pt.x}
                  y={pt.y - 19}
                  textAnchor="middle"
                  fill={pt.primary ? INK.text : INK.textBody}
                  fontFamily={FONTS.mono}
                  fontSize={11}
                  fontWeight={600}
                  letterSpacing={1.2}
                >
                  {pt.code}
                </text>
                <text
                  x={pt.x + pt.dx}
                  y={pt.y + 27}
                  textAnchor="middle"
                  fill="#8A94A6"
                  fontFamily={FONTS.mono}
                  fontSize={10}
                  letterSpacing={0.9}
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </g>
        </svg>

        {/* Bottom legend bar inside blueprint */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "#0F1624",
            borderTop: `1px solid ${INK.rule}`,
            padding: "14px 26px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: FONTS.mono,
            fontSize: 11,
            letterSpacing: "0.12em",
            color: INK.textMuted,
          }}
        >
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 22, height: 2.5, backgroundColor: INK.accent, display: "inline-block" }} />
              PIPA TRANSMISI UTAMA
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 22, height: 1.5, backgroundColor: INK.stone, display: "inline-block" }} />
              PIPA DISTRIBUSI
            </span>
          </div>
          <span style={{ color: INK.textFaint }}>SKEMA ILUSTRATIF · BASIS DATA &amp; GIS</span>
        </div>
      </div>
    </div>
  );
};

export const Scene4Gis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const driftScale = interpolate(frame, [0, durationInFrames], [1, 1.018], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: INK.bgSlate, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${driftScale}` }}>
        <EditorialHeader
          theme="ink"
          chapterCode="BABAK IV"
          chapterTitle="KONSOLIDASI DATA & GIS"
          years="2023 – 2025"
          stepIndex={4}
        />

        <div
          style={{
            position: "absolute",
            top: FRAME.contentTop,
            left: FRAME.marginX,
            right: FRAME.marginX,
            bottom: 122,
            display: "flex",
            gap: 60,
            alignItems: "stretch",
          }}
        >
          {/* Left 38%: Calm vertical editorial stack */}
          <div
            style={{
              width: "38%",
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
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
                    marginBottom: 12,
                  }}
                >
                  HYBRID CLOUD · TATA KELOLA DATA
                </div>
              </FadeSettle>

              <RevealMask delaySec={0.3} durationSec={0.9}>
                <div
                  style={{
                    fontFamily: FONTS.serif,
                    fontSize: 92,
                    lineHeight: 0.92,
                    color: INK.text,
                    letterSpacing: "-0.03em",
                  }}
                >
                  2023—25
                </div>
              </RevealMask>

              <RevealMask delaySec={0.48} durationSec={0.85}>
                <h2
                  style={{
                    margin: "16px 0 0 0",
                    fontFamily: FONTS.serif,
                    fontStyle: "italic",
                    fontSize: 36,
                    lineHeight: 1.2,
                    fontWeight: 400,
                    color: INK.stone,
                  }}
                >
                  Menata kedalaman data dan peta jaringan.
                </h2>
              </RevealMask>
            </div>

            <div>
              <HairlineRule color={INK.ruleStrong} delaySec={0.5} durationSec={0.8} />
              {STAGES.map((st) => {
                const focus = interpolate(
                  t,
                  [st.activateSec - 0.5, st.activateSec + 0.5],
                  [0.32, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );
                return (
                  <div
                    key={st.year}
                    style={{
                      padding: "22px 0",
                      borderBottom: `1px solid ${INK.rule}`,
                      opacity: focus,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.serif,
                          fontSize: 30,
                          color: INK.accent,
                        }}
                      >
                        {st.year}
                      </span>
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 11,
                          letterSpacing: "0.13em",
                          color: INK.textFaint,
                        }}
                      >
                        {st.tag}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 21,
                        fontWeight: 600,
                        color: INK.text,
                        marginTop: 6,
                      }}
                    >
                      {st.title}
                    </div>
                    <p
                      style={{
                        margin: "6px 0 0 0",
                        fontFamily: FONTS.sans,
                        fontSize: 16,
                        lineHeight: 1.5,
                        color: INK.textMuted,
                      }}
                    >
                      {st.detail}
                    </p>
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: 18,
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  color: INK.textMuted,
                  textTransform: "uppercase",
                }}
              >
                <span style={{ color: INK.textFaint }}>ALUR · </span>
                Data Terpisah{" "}
                <span style={{ color: INK.accent }}>──→</span> Basis Data &amp;
                Peta Spasial
              </div>
            </div>
          </div>

          {/* Right 62%: Topographic GIS Plate */}
          <FadeSettle
            delaySec={0.35}
            durationSec={0.9}
            distancePx={12}
            style={{ flex: 1, display: "flex", flexDirection: "column" }}
          >
            <GisBlueprintPlate />
          </FadeSettle>
        </div>
      </AbsoluteFill>

      <CinemaSubtitle
        cues={SCENES.era4.cues}
        voDelaySec={VO_DELAY_SEC}
        theme="ink"
      />
      <FilmGrain theme="ink" />
    </AbsoluteFill>
  );
};
