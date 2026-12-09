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
import { EASE, FRAME, INK } from "../design/tokens";

const INDEX_ITEMS = [
  { code: "I", years: "1999 – 2004", label: "Fondasi DOS & Desktop" },
  { code: "II", years: "2011 – 2012", label: "Koneksi Daring & SIMPADU" },
  { code: "III", years: "2015 – 2021", label: "Migrasi Web & Mobile" },
  { code: "IV", years: "2023 – 2025", label: "Konsolidasi Data & GIS" },
  { code: "V", years: "2026", label: "IoT & Command Center" },
];

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Subtle slow cinema push-in across opening card
  const driftScale = interpolate(frame, [0, durationInFrames], [1, 1.022], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ghostX = interpolate(frame, [0, durationInFrames], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineProgress = interpolate(frame, [0.4 * fps, 2.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: INK.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${driftScale}` }}>
        {/* Quiet oversized archival watermark in hairline stroke */}
        <div
          style={{
            position: "absolute",
            right: -30,
            bottom: 92,
            fontFamily: FONTS.serif,
            fontSize: 320,
            lineHeight: 0.85,
            fontWeight: 400,
            color: "transparent",
            WebkitTextStroke: `1px ${INK.rule}`,
            letterSpacing: "-0.04em",
            opacity: 0.42,
            translate: `${ghostX}px 0px`,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          1999
        </div>

        {/* Top subtle registration bar */}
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
              alignItems: "center",
              paddingBottom: 16,
              fontFamily: FONTS.mono,
              fontSize: 13,
              letterSpacing: "0.16em",
              color: INK.textMuted,
              textTransform: "uppercase",
            }}
          >
            <span>DOKUMENTASI TRANSFORMASI DIGITAL</span>
            <span>PROLOG · REEL 1999—2026</span>
          </div>
          <HairlineRule color={INK.rule} delaySec={0.1} durationSec={1.0} />
        </div>

        {/* Main asymmetric title composition */}
        <div
          style={{
            position: "absolute",
            top: 170,
            left: FRAME.marginX,
            right: FRAME.marginX,
            bottom: 156,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 88,
          }}
        >
          {/* Left 64%: Identity + Hero Editorial Title */}
          <div
            style={{
              flex: "1 1 64%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              paddingBottom: 24,
            }}
          >
            <FadeSettle delaySec={0.2} durationSec={0.9}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <PdMark size={68} borderColor={INK.stone} />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 18,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      color: INK.text,
                      textTransform: "uppercase",
                    }}
                  >
                    Perumda Air Minum Tirta Sukapura
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      letterSpacing: "0.14em",
                      color: INK.textMuted,
                      marginTop: 5,
                      textTransform: "uppercase",
                    }}
                  >
                    Kabupaten Tasikmalaya · Sub Bagian TI
                  </div>
                </div>
              </div>
            </FadeSettle>

            <div>
              <FadeSettle delaySec={0.45} durationSec={0.7}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    letterSpacing: "0.18em",
                    color: INK.accent,
                    marginBottom: 22,
                    textTransform: "uppercase",
                  }}
                >
                  27 Tahun · 1999 — 2026
                </div>
              </FadeSettle>

              <RevealMask delaySec={0.55} durationSec={0.95}>
                <h1
                  style={{
                    margin: 0,
                    fontFamily: FONTS.serif,
                    fontSize: 112,
                    lineHeight: 0.98,
                    fontWeight: 400,
                    letterSpacing: "-0.025em",
                    color: INK.text,
                  }}
                >
                  Transformasi
                </h1>
              </RevealMask>

              <RevealMask delaySec={0.75} durationSec={0.95}>
                <div
                  style={{
                    fontFamily: FONTS.serif,
                    fontStyle: "italic",
                    fontSize: 112,
                    lineHeight: 1.02,
                    fontWeight: 400,
                    letterSpacing: "-0.02em",
                    color: INK.stone,
                  }}
                >
                  Teknologi Informasi
                </div>
              </RevealMask>

              <div
                style={{
                  marginTop: 34,
                  width: 480,
                  height: 2,
                  backgroundColor: INK.accent,
                  transformOrigin: "left center",
                  scale: `${lineProgress} 1`,
                }}
              />

              <FadeSettle delaySec={1.15} durationSec={0.9}>
                <p
                  style={{
                    margin: "22px 0 0 0",
                    fontFamily: FONTS.sans,
                    fontSize: 22,
                    lineHeight: 1.55,
                    fontWeight: 400,
                    color: INK.textMuted,
                    maxWidth: 660,
                  }}
                >
                  Dari pencatatan lokal berbasis DOS hingga kendali jaringan air
                  real-time dan Master Plan TI 2027–2030.
                </p>
              </FadeSettle>
            </div>
          </div>

          {/* Right 32%: Quiet Film Chapter Index */}
          <div
            style={{
              width: 460,
              flexShrink: 0,
              paddingBottom: 24,
            }}
          >
            <FadeSettle delaySec={0.9} durationSec={0.7}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  letterSpacing: "0.18em",
                  color: INK.textFaint,
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                DAFTAR BABAK
              </div>
            </FadeSettle>

            <HairlineRule color={INK.ruleStrong} delaySec={0.95} durationSec={0.7} />

            {INDEX_ITEMS.map((item, idx) => (
              <FadeSettle
                key={item.code}
                delaySec={1.2 + idx * 0.22}
                durationSec={0.65}
                distancePx={10}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    padding: "16px 0",
                    borderBottom: `1px solid ${INK.rule}`,
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                    <span
                      style={{
                        fontFamily: FONTS.serif,
                        fontStyle: "italic",
                        fontSize: 18,
                        color: INK.accent,
                        width: 26,
                      }}
                    >
                      {item.code}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 17,
                        fontWeight: 400,
                        color: INK.textBody,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      color: INK.textMuted,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.years}
                  </span>
                </div>
              </FadeSettle>
            ))}
          </div>
        </div>
      </AbsoluteFill>

      <CinemaSubtitle
        cues={SCENES.intro.cues}
        voDelaySec={VO_DELAY_SEC}
        theme="ink"
      />
      <FilmGrain theme="ink" />
    </AbsoluteFill>
  );
};
