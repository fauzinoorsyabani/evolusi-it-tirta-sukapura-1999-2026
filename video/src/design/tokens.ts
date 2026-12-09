import { Easing } from "remotion";

/**
 * Editorial documentary matte palettes — strictly flat solid surfaces.
 * Zero neon glows, zero radial-gradient blobs, zero AI glassmorphism.
 */
export const PAPER = {
  bg: "#EFECE5",         // Warm archival cotton paper
  bgAlt: "#F3F1EB",      // Crisp gallery ivory
  surface: "#E5E1D7",    // Solid recessed archival plate
  plateDark: "#141815",  // Authentic CRT / archival slate plate
  ink: "#15171C",        // Warm carbon ink
  inkBody: "#2E323B",    // Body copy ink
  inkMuted: "#595E68",   // Secondary editorial labels
  inkFaint: "#87837A",   // Registration marks & hairline ticks
  rule: "#CAC5B9",       // 1px print rule
  ruleStrong: "#15171C", // Emphasis rule
  accent: "#0073A8",     // Deep Tirta Sukapura blue (accessible on paper)
  accentSoft: "#D5E6EF", // Flat muted wash for active rail/table row
  stone: "#BEB9AD",      // Outer ring color from official Tirta Sukapura logo
} as const;

export const INK = {
  bg: "#0D1016",         // Matte cinema charcoal-black (Prolog & 2026)
  bgSlate: "#101622",    // Matte Tirta deep navy-slate (2011 & 2023)
  surface: "#161C28",    // Flat matte panel (zero blur/glass)
  surfaceHi: "#1C2433",  // Elevated solid slate
  text: "#F2EFE9",       // Warm bone white
  textBody: "#D4D2CC",   // Calm secondary editorial white
  textMuted: "#8F96A3",  // Muted metadata
  textFaint: "#565E6D",  // Subtle grid ticks & coordinates
  rule: "#262E3E",       // 1px architectural hairline
  ruleStrong: "#F2EFE9", // Crisp emphasis rule
  accent: "#1AA5E0",     // Restrained Tirta Sukapura cyan (photographic, non-neon)
  accentMuted: "#13344A",// Solid muted blue tint
  stone: "#BEB9AD",      // Official Tirta Sukapura logo stone grey
  phosphor: "#7BD389",   // Muted archival CRT green (non-neon)
  amber: "#D4A359",      // Muted archival warm amber
} as const;

/** Weighted editorial easing — calm, deliberate, zero rubbery bounce. */
export const EASE = {
  editorial: Easing.bezier(0.22, 1, 0.36, 1),
  smooth: Easing.bezier(0.4, 0, 0.2, 1),
  gentleOut: Easing.bezier(0.16, 1, 0.3, 1),
} as const;

/** Safe area framing for 1920x1080 broadcast documentary layout. */
export const FRAME = {
  width: 1920,
  height: 1080,
  marginX: 112,
  topBarY: 46,
  contentTop: 126,
  contentBottom: 148,
} as const;
