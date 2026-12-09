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

const SchematicDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Link 1 draws around 5.8s ("Pembayaran tagihan terhubung secara daring bersama PT Pos")
  const line1 = interpolate(frame, [5.0 * fps, 7.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  // Link 2 draws around 9.2s ("lahirnya cikal bakal SIMPADU dan sewa server terpusat")
  const line2 = interpolate(frame, [8.6 * fps, 10.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  // Subtle single dot traveling smoothly along line 1 once connected
  const pulse1 = ((frame / fps) * 0.45) % 1;
  const pulse2 = ((frame / fps + 0.5) * 0.45) % 1;

  const node2Active = interpolate(frame, [6.2 * fps, 7.0 * fps], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const node3Active = interpolate(frame, [9.6 * fps, 10.6 * fps], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        backgroundColor: INK.surface,
        border: `1px solid ${INK.rule}`,
        padding: "30px 36px 24px 36px",
        position: "relative",
      }}
    >
      {/* Blueprint top micro-label */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONTS.mono,
          fontSize: 12,
          letterSpacing: "0.14em",
          color: "#80899A",
          marginBottom: 14,
        }}
      >
        <span>SKEMA 02 — ARSITEKTUR KONEKSI DARING AWAL</span>
        <span>SWITCHING · SERVER TERPUSAT</span>
      </div>

      <svg viewBox="0 0 1620 270" width="100%" height={270}>
        {/* Subtle drafting grid lines */}
        {[160, 320, 480, 640, 800, 960, 1120, 1280, 1440].map((gx) => (
          <line
            key={gx}
            x1={gx}
            y1={0}
            x2={gx}
            y2={270}
            stroke={INK.rule}
            strokeWidth={0.6}
            opacity={0.45}
          />
        ))}
        <line
          x1={0}
          y1={135}
          x2={1620}
          y2={135}
          stroke={INK.rule}
          strokeWidth={0.7}
          strokeDasharray="4 6"
          opacity={0.6}
        />

        {/* Node 1: Unit Pelayanan Desktop */}
        <g>
          <rect
            x={40}
            y={52}
            width={360}
            height={166}
            fill={INK.bgSlate}
            stroke={INK.stone}
            strokeWidth={1.5}
          />
          <text
            x={68}
            y={90}
            fill={INK.textMuted}
            fontFamily={FONTS.mono}
            fontSize={12}
            letterSpacing={2}
          >
            01 · TITIK LAYANAN
          </text>
          <text
            x={68}
            y={136}
            fill={INK.text}
            fontFamily={FONTS.serif}
            fontSize={32}
          >
            Loket Desktop
          </text>
          <text
            x={68}
            y={168}
            fill={INK.textMuted}
            fontFamily={FONTS.sans}
            fontSize={16}
          >
            Unit kerja &amp; cabang pelayanan
          </text>
          <line x1={68} y1={188} x2={372} y2={188} stroke={INK.rule} strokeWidth={1} />
          <text x={68} y={206} fill={INK.textFaint} fontFamily={FONTS.mono} fontSize={11}>
            BILLING DESKTOP
          </text>
        </g>

        {/* Link 1 -> 2 */}
        <line
          x1={400}
          y1={135}
          x2={400 + 230 * line1}
          y2={135}
          stroke={INK.accent}
          strokeWidth={2}
        />
        {line1 > 0.95 && (
          <circle
            cx={408 + 214 * pulse1}
            cy={135}
            r={4}
            fill={INK.text}
          />
        )}
        <text
          x={515}
          y={114}
          textAnchor="middle"
          fill={INK.accent}
          fontFamily={FONTS.mono}
          fontSize={12}
          letterSpacing={1.5}
          opacity={line1}
        >
          SWITCHING · 2011
        </text>
        <text
          x={515}
          y={162}
          textAnchor="middle"
          fill={INK.textMuted}
          fontFamily={FONTS.mono}
          fontSize={11}
          opacity={line1}
        >
          JARINGAN PT POS
        </text>

        {/* Node 2: Online Payment Switching / Server */}
        <g opacity={node2Active}>
          <rect
            x={630}
            y={52}
            width={360}
            height={166}
            fill={INK.bgSlate}
            stroke={line1 > 0.8 ? INK.accent : INK.rule}
            strokeWidth={1.5}
          />
          <text
            x={658}
            y={90}
            fill={INK.accent}
            fontFamily={FONTS.mono}
            fontSize={12}
            letterSpacing={2}
          >
            02 · KONEKSI DARING
          </text>
          <text
            x={658}
            y={136}
            fill={INK.text}
            fontFamily={FONTS.serif}
            fontSize={32}
          >
            PT Pos &amp; Sewa Server
          </text>
          <text
            x={658}
            y={168}
            fill={INK.textMuted}
            fontFamily={FONTS.sans}
            fontSize={16}
          >
            Pembayaran daring lintas pihak ketiga
          </text>
          <line x1={658} y1={188} x2={962} y2={188} stroke={INK.rule} strokeWidth={1} />
          <text x={658} y={206} fill={INK.textFaint} fontFamily={FONTS.mono} fontSize={11}>
            HOSTING TERPUSAT · 2011—2012
          </text>
        </g>

        {/* Link 2 -> 3 */}
        <line
          x1={990}
          y1={135}
          x2={990 + 230 * line2}
          y2={135}
          stroke={INK.accent}
          strokeWidth={2}
        />
        {line2 > 0.95 && (
          <circle
            cx={998 + 214 * pulse2}
            cy={135}
            r={4}
            fill={INK.text}
          />
        )}
        <text
          x={1105}
          y={114}
          textAnchor="middle"
          fill={INK.accent}
          fontFamily={FONTS.mono}
          fontSize={12}
          letterSpacing={1.5}
          opacity={line2}
        >
          TONGGAK · 2012
        </text>
        <text
          x={1105}
          y={162}
          textAnchor="middle"
          fill={INK.textMuted}
          fontFamily={FONTS.mono}
          fontSize={11}
          opacity={line2}
        >
          DATA TERINTEGRASI
        </text>

        {/* Node 3: Awal Mula SIMPADU */}
        <g opacity={node3Active}>
          <rect
            x={1220}
            y={52}
            width={360}
            height={166}
            fill={INK.accentMuted}
            stroke={line2 > 0.8 ? INK.accent : INK.rule}
            strokeWidth={2}
          />
          <text
            x={1248}
            y={90}
            fill={INK.text}
            fontFamily={FONTS.mono}
            fontSize={12}
            letterSpacing={2}
          >
            03 · SISTEM TERPADU
          </text>
          <text
            x={1248}
            y={136}
            fill={INK.text}
            fontFamily={FONTS.serif}
            fontSize={34}
          >
            SIMPADU
          </text>
          <text
            x={1248}
            y={168}
            fill={INK.textBody}
            fontFamily={FONTS.sans}
            fontSize={16}
          >
            Sistem Pelayanan Terpadu awal
          </text>
          <line x1={1248} y1={188} x2={1552} y2={188} stroke={INK.accent} strokeWidth={1} opacity={0.5} />
          <text x={1248} y={206} fill={INK.stone} fontFamily={FONTS.mono} fontSize={11}>
            ONLINE PAYMENT · BILLING CORE
          </text>
        </g>

        {/* Corner drafting crosshairs */}
        <path d="M 10 20 L 24 20 M 17 13 L 17 27" stroke={INK.textFaint} strokeWidth={1} />
        <path d="M 1596 20 L 1610 20 M 1603 13 L 1603 27" stroke={INK.textFaint} strokeWidth={1} />
      </svg>
    </div>
  );
};

export const Scene2Online: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const note1Focus = interpolate(t, [5.3, 6.2], [0.32, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const note2Focus = interpolate(t, [8.6, 9.6], [0.32, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const driftScale = interpolate(frame, [0, durationInFrames], [1, 1.018], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: INK.bgSlate, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${driftScale}` }}>
        <EditorialHeader
          theme="ink"
          chapterCode="BABAK II"
          chapterTitle="KONEKSI DARING & SIMPADU"
          years="2011 – 2012"
          stepIndex={2}
        />

        {/* Widescreen 3-band poster layout */}
        <div
          style={{
            position: "absolute",
            top: FRAME.contentTop,
            left: FRAME.marginX,
            right: FRAME.marginX,
            bottom: 142,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Band 1: Asymmetric Headline + Giant Year */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 48,
            }}
          >
            <div>
              <FadeSettle delaySec={0.2} durationSec={0.7}>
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
                  DARI OFFLINE KE TRANSAKSI DIGITAL
                </div>
              </FadeSettle>
              <RevealMask delaySec={0.3} durationSec={0.9}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: FONTS.serif,
                    fontSize: 64,
                    lineHeight: 1.05,
                    fontWeight: 400,
                    color: INK.text,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Menjembatani jarak{" "}
                  <span style={{ fontStyle: "italic", color: INK.stone }}>
                    antar unit.
                  </span>
                </h2>
              </RevealMask>
            </div>

            <RevealMask delaySec={0.45} durationSec={0.9}>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 108,
                  lineHeight: 0.88,
                  fontWeight: 400,
                  letterSpacing: "-0.03em",
                  color: INK.text,
                  whiteSpace: "nowrap",
                }}
              >
                2011<span style={{ color: INK.accent }}>/</span>12
              </div>
            </RevealMask>
          </div>

          {/* Band 2: Full-width architectural schematic */}
          <FadeSettle delaySec={0.65} durationSec={0.85} distancePx={14}>
            <SchematicDiagram />
          </FadeSettle>

          {/* Band 3: 3-column Swiss editorial footnotes */}
          <div>
            <HairlineRule color={INK.rule} delaySec={0.8} durationSec={0.9} />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                paddingTop: 22,
                gap: 44,
              }}
            >
              <div
                style={{
                  borderRight: `1px solid ${INK.rule}`,
                  paddingRight: 36,
                  opacity: note1Focus,
                }}
              >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      color: INK.accent,
                      letterSpacing: "0.14em",
                    }}
                  >
                    2011 · BILLING ONLINE
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 21,
                      fontWeight: 600,
                      color: INK.text,
                      marginTop: 8,
                    }}
                  >
                    Kerja Sama Switching PT Pos
                  </div>
                  <p
                    style={{
                      margin: "6px 0 0 0",
                      fontFamily: FONTS.sans,
                      fontSize: 16,
                      lineHeight: 1.55,
                      color: INK.textMuted,
                    }}
                  >
                    Tagihan air mulai dapat dibayar daring di luar loket fisik
                    kantor melalui jaringan mitra switching.
                  </p>
                </div>

              <div
                style={{
                  borderRight: `1px solid ${INK.rule}`,
                  paddingRight: 36,
                  opacity: note2Focus,
                }}
              >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      color: INK.accent,
                      letterSpacing: "0.14em",
                    }}
                  >
                    2012 · AWAL SIMPADU
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 21,
                      fontWeight: 600,
                      color: INK.text,
                      marginTop: 8,
                    }}
                  >
                    SIMPADU &amp; Sewa Server
                  </div>
                  <p
                    style={{
                      margin: "6px 0 0 0",
                      fontFamily: FONTS.sans,
                      fontSize: 16,
                      lineHeight: 1.55,
                      color: INK.textMuted,
                    }}
                  >
                    Pembangunan Sistem Pelayanan Terpadu sebagai fondasi
                    digitalisasi transaksi dengan server sewa.
                  </p>
                </div>

              <FadeSettle delaySec={1.3} durationSec={0.7} distancePx={10}>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      color: INK.stone,
                      letterSpacing: "0.14em",
                    }}
                  >
                    KONTEKS GLOBAL · CATATAN
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 21,
                      fontWeight: 600,
                      color: INK.text,
                      marginTop: 8,
                    }}
                  >
                    Broadband &amp; Awal Cloud
                  </div>
                  <p
                    style={{
                      margin: "6px 0 0 0",
                      fontFamily: FONTS.sans,
                      fontSize: 16,
                      lineHeight: 1.55,
                      color: INK.textMuted,
                    }}
                  >
                    Aplikasi desktop masih menuntut instalasi di tiap unit —
                    mendorong transisi menuju web di babak berikutnya.
                  </p>
                </div>
              </FadeSettle>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <CinemaSubtitle
        cues={SCENES.era2.cues}
        voDelaySec={VO_DELAY_SEC}
        theme="ink"
      />
      <FilmGrain theme="ink" />
    </AbsoluteFill>
  );
};
