import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "../design/fonts";
import { EASE, FRAME, INK, PAPER } from "../design/tokens";

export type SubtitleCue = {
  startMs: number;
  endMs: number;
  text: string;
};

/**
 * Subtle organic 35mm film grain (stepped every 3 frames for ~10fps texture).
 * Keeps flat solid surfaces tactile and photographic without gradients.
 */
export const FilmGrain: React.FC<{ theme: "paper" | "ink" }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 3) % 120;
  const opacity = theme === "paper" ? 0.038 : 0.045;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id={`grain-${theme}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves={2}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${theme})`} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Masked baseline text reveal — classic film title technique.
 */
export const RevealMask: React.FC<{
  delaySec?: number;
  durationSec?: number;
  offsetPx?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  delaySec = 0,
  durationSec = 0.85,
  offsetPx = 110,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = delaySec * fps;
  const end = (delaySec + durationSec) * fps;

  const y = interpolate(frame, [start, end], [offsetPx, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  const opacity = interpolate(frame, [start, start + durationSec * 0.45 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ overflow: "hidden", ...style }}>
      <div style={{ translate: `0px ${y}%`, opacity }}>{children}</div>
    </div>
  );
};

/**
 * Calm vertical settle without overflow clipping (for multi-line blocks/tables).
 */
export const FadeSettle: React.FC<{
  delaySec?: number;
  durationSec?: number;
  distancePx?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  delaySec = 0,
  durationSec = 0.75,
  distancePx = 18,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = delaySec * fps;
  const end = (delaySec + durationSec) * fps;

  const y = interpolate(frame, [start, end], [distancePx, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  const opacity = interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  return (
    <div style={{ translate: `0px ${y}px`, opacity, ...style }}>{children}</div>
  );
};

/**
 * Crisp 1px architectural hairline rule drawn left-to-right.
 */
export const HairlineRule: React.FC<{
  color: string;
  delaySec?: number;
  durationSec?: number;
  thickness?: number;
  style?: React.CSSProperties;
}> = ({
  color,
  delaySec = 0,
  durationSec = 0.9,
  thickness = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(
    frame,
    [delaySec * fps, (delaySec + durationSec) * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.editorial,
    },
  );

  return (
    <div
      style={{
        width: "100%",
        height: thickness,
        backgroundColor: color,
        transformOrigin: "left center",
        scale: `${progress} 1`,
        ...style,
      }}
    />
  );
};

/**
 * Dignified circular Tirta Sukapura logo mark (no neon drop-shadow!).
 */
export const PdMark: React.FC<{
  size: number;
  borderColor?: string;
}> = ({ size, borderColor = PAPER.stone }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      overflow: "hidden",
      border: `1.5px solid ${borderColor}`,
      backgroundColor: "#FFFFFF",
      flexShrink: 0,
    }}
  >
    <Img
      src={staticFile("assets/logo-perumda-tirta-sukapura.webp")}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>
);

/**
 * Quiet editorial chapter header with subtle registration metadata & progress bar.
 */
export const EditorialHeader: React.FC<{
  theme: "paper" | "ink";
  chapterCode: string;
  chapterTitle: string;
  years: string;
  stepIndex: number; // 1..5
  totalSteps?: number;
}> = ({
  theme,
  chapterCode,
  chapterTitle,
  years,
  stepIndex,
  totalSteps = 5,
}) => {
  const isPaper = theme === "paper";
  const fg = isPaper ? PAPER.ink : INK.text;
  const muted = isPaper ? PAPER.inkMuted : INK.textMuted;
  const rule = isPaper ? PAPER.rule : INK.rule;
  const accent = isPaper ? PAPER.accent : INK.accent;

  return (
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
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 16,
          fontFamily: FONTS.mono,
          fontSize: 13,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: muted,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <PdMark size={28} borderColor={isPaper ? PAPER.rule : INK.rule} />
          <span style={{ color: fg, fontWeight: 500 }}>
            TIRTA SUKAPURA
          </span>
          <span style={{ opacity: 0.45 }}>/</span>
          <span>ARSIP TI 1999–2026</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <span>
            <strong style={{ color: accent, fontWeight: 600 }}>
              {chapterCode}
            </strong>{" "}
            · {chapterTitle}
          </span>
          <span style={{ opacity: 0.45 }}>|</span>
          <span style={{ color: fg, fontWeight: 500 }}>{years}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 6 }}>
            {Array.from({ length: totalSteps }).map((_, i) => {
              const active = i + 1 === stepIndex;
              const passed = i + 1 < stepIndex;
              return (
                <div
                  key={i}
                  style={{
                    width: active ? 26 : 10,
                    height: 3,
                    backgroundColor: active
                      ? accent
                      : passed
                        ? fg
                        : rule,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <HairlineRule color={rule} delaySec={0.05} durationSec={0.7} />
    </div>
  );
};

/**
 * Authentic documentary cinema subtitles — timed phrase-by-phrase to the narrator.
 * Clean, calm, bottom-anchored, zero bulky colored-border AI cards.
 */
export const CinemaSubtitle: React.FC<{
  cues: SubtitleCue[];
  voDelaySec: number;
  theme: "paper" | "ink";
}> = ({ cues, voDelaySec, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localMs = (frame / fps - voDelaySec) * 1000;

  const active = cues.find((c) => localMs >= c.startMs - 80 && localMs <= c.endMs + 240);
  if (!active) return null;

  const fadeIn = interpolate(localMs, [active.startMs - 80, active.startMs + 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(localMs, [active.endMs - 100, active.endMs + 240], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);

  const isPaper = theme === "paper";

  return (
    <div
      style={{
        position: "absolute",
        bottom: 26,
        left: FRAME.marginX + 40,
        right: FRAME.marginX + 40,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
      }}
    >
      <div
        style={{
          padding: "8px 26px",
          backgroundColor: isPaper
            ? "rgba(21, 23, 28, 0.9)"
            : "rgba(9, 12, 18, 0.78)",
          maxWidth: 1360,
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.sans,
            fontSize: 25,
            lineHeight: 1.4,
            fontWeight: 400,
            letterSpacing: "0.005em",
            color: "#F5F3EE",
            textAlign: "center",
            textWrap: "balance",
          }}
        >
          {active.text}
        </p>
      </div>
    </div>
  );
};
