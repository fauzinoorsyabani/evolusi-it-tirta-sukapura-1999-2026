import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CinemaSubtitle,
  FadeSettle,
  FilmGrain,
  HairlineRule,
  PdMark,
  RevealMask,
} from "../components/FilmPrimitives";
import { SCENES, VO_DELAY_SEC } from "../data/timeline";
import { FONTS } from "../design/fonts";
import { EASE, FRAME, PAPER } from "../design/tokens";

const CONTINUITY_TICKS = [
  { year: "1999", label: "DOS" },
  { year: "2004", label: "Desktop" },
  { year: "2012", label: "SIMPADU" },
  { year: "2015", label: "Web & CATER" },
  { year: "2021", label: "Simpay" },
  { year: "2024", label: "GIS" },
  { year: "2026", label: "IoT & CC" },
  { year: "2027–30", label: "Smart Utility", future: true },
];

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const lineSweep = interpolate(frame, [0.4 * fps, 2.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  // Gentle quiet fade-to-paper breath? No, stay crisp & dignified until the last second
  const endFade = interpolate(
    frame,
    [durationInFrames - 24, durationInFrames],
    [1, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER.bg,
        overflow: "hidden",
        opacity: endFade,
      }}
    >
      {/* Top registration bar */}
      <div
        style={{
          position: "absolute",
          top: FRAME.topBarY,
          left: FRAME.marginX,
          right: FRAME.marginX,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingBottom: 16,
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.16em",
            color: PAPER.inkMuted,
            textTransform: "uppercase",
          }}
        >
          <span>EPILOG · ARSIP 1999—2026</span>
          <span>OUTLOOK MASTER PLAN TI 2027—2030</span>
        </div>
        <HairlineRule color={PAPER.rule} delaySec={0.05} durationSec={0.8} />
      </div>

      {/* Main serene closing stage — generous negative space */}
      <div
        style={{
          position: "absolute",
          top: 190,
          left: FRAME.marginX,
          right: FRAME.marginX,
          bottom: 138,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Top continuity timeline across full 1999 -> 2030 arc */}
        <div style={{ width: "100%" }}>
          <div style={{ position: "relative", height: 2, backgroundColor: PAPER.rule }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: PAPER.ink,
                transformOrigin: "left center",
                scale: `${lineSweep} 1`,
              }}
            />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(8, 1fr)",
              marginTop: 14,
            }}
          >
            {CONTINUITY_TICKS.map((tk, i) => (
              <FadeSettle
                key={tk.year}
                delaySec={0.45 + i * 0.16}
                durationSec={0.55}
                distancePx={6}
              >
                <div
                  style={{
                    borderLeft: `1px solid ${tk.future ? PAPER.accent : PAPER.rule}`,
                    paddingLeft: 12,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: tk.future ? 600 : 500,
                      color: tk.future ? PAPER.accent : PAPER.ink,
                    }}
                  >
                    {tk.year}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 13,
                      color: tk.future ? PAPER.ink : PAPER.inkMuted,
                      marginTop: 2,
                    }}
                  >
                    {tk.label}
                  </div>
                </div>
              </FadeSettle>
            ))}
          </div>
        </div>

        {/* Center dignified emblem + title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <FadeSettle delaySec={0.6} durationSec={0.95} distancePx={12}>
            <PdMark size={132} borderColor={PAPER.stone} />
          </FadeSettle>

          <FadeSettle delaySec={1.0} durationSec={0.75}>
            <div
              style={{
                marginTop: 32,
                fontFamily: FONTS.mono,
                fontSize: 14,
                letterSpacing: "0.2em",
                color: PAPER.accent,
                textTransform: "uppercase",
              }}
            >
              MASTER PLAN TEKNOLOGI INFORMASI 2027 – 2030
            </div>
          </FadeSettle>

          <RevealMask delaySec={1.15} durationSec={0.95}>
            <h2
              style={{
                margin: "16px 0 0 0",
                fontFamily: FONTS.serif,
                fontSize: 94,
                lineHeight: 1.02,
                fontWeight: 400,
                letterSpacing: "-0.025em",
                color: PAPER.ink,
              }}
            >
              <span style={{ fontStyle: "italic", color: PAPER.inkMuted }}>
                Menuju{" "}
              </span>
              Smart Water Utility
            </h2>
          </RevealMask>

          <FadeSettle delaySec={1.65} durationSec={0.8}>
            <p
              style={{
                margin: "18px 0 0 0",
                fontFamily: FONTS.sans,
                fontSize: 22,
                fontWeight: 400,
                color: PAPER.inkBody,
                letterSpacing: "0.02em",
              }}
            >
              Perumda Air Minum Tirta Sukapura · Kabupaten Tasikmalaya
            </p>
          </FadeSettle>
        </div>

        {/* Bottom quiet end credit */}
        <FadeSettle delaySec={2.1} durationSec={0.8}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              letterSpacing: "0.14em",
              color: PAPER.inkMuted,
              borderTop: `1px solid ${PAPER.rule}`,
              paddingTop: 14,
              paddingLeft: 32,
              paddingRight: 32,
            }}
          >
            www.perumdaairminumtirtasukapura.com
          </div>
        </FadeSettle>
      </div>

      <CinemaSubtitle
        cues={SCENES.closing.cues}
        voDelaySec={VO_DELAY_SEC}
        theme="paper"
      />
      <FilmGrain theme="paper" />
    </AbsoluteFill>
  );
};
