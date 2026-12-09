import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadIBMPlexMono } from "@remotion/google-fonts/IBMPlexMono";

const newsreaderNormal = loadNewsreader("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

loadNewsreader("italic", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

const jakarta = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const plexMono = loadIBMPlexMono("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

export const FONTS = {
  serif: `${newsreaderNormal.fontFamily}, Georgia, "Times New Roman", serif`,
  sans: `${jakarta.fontFamily}, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
  mono: `${plexMono.fontFamily}, Consolas, "Courier New", monospace`,
} as const;
