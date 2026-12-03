import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";
import { loadFont as loadTajawal } from "@remotion/google-fonts/Tajawal";
import { loadFont as loadIbmPlex } from "@remotion/google-fonts/IBMPlexSansArabic";
import { loadFont as loadAlmarai } from "@remotion/google-fonts/Almarai";
import type {
  HikayaAyyubProps,
  StorySegment,
  StoryVisualKind,
} from "./episodeProps";

const resolveFontFamily = (
  name: HikayaAyyubProps["fontFamilyName"]
): string => {
  switch (name) {
    case "Tajawal":
      return loadTajawal("normal", { weights: ["500", "700", "800"] }).fontFamily;
    case "IBM Plex Sans Arabic":
      return loadIbmPlex("normal", { weights: ["500", "700"] }).fontFamily;
    case "Almarai":
      return loadAlmarai("normal", { weights: ["700", "800"] }).fontFamily;
    case "Cairo":
    default:
      return loadCairo("normal", { weights: ["600", "700", "800", "900"] })
        .fontFamily;
  }
};

const TopLogoBadge: React.FC<{
  logoSrc: string;
  channelName: string;
  subtitle: string;
  creamBg: string;
  accentOrange: string;
  primaryText: string;
  fontFamily: string;
}> = ({
  logoSrc,
  channelName,
  subtitle,
  creamBg,
  accentOrange,
  primaryText,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const microFloat = Math.sin(frame * 0.08) * 3;

  return (
    <div
      style={{
        position: "absolute",
        top: 90,
        left: "50%",
        transform: `translateX(-50%) translateY(${microFloat}px)`,
        zIndex: 20,
        width: 196,
        height: 196,
        borderRadius: 999,
        backgroundColor: creamBg,
        border: `4px solid ${accentOrange}55`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 12px 28px rgba(0,0,0,0.22)",
        fontFamily,
      }}
    >
      <Img
        src={logoSrc}
        style={{
          width: 104,
          height: 104,
          objectFit: "contain",
        }}
      />
      <div
        style={{
          fontSize: 22,
          fontWeight: 900,
          color: primaryText,
          lineHeight: 1.15,
          marginTop: -4,
        }}
      >
        {channelName}
      </div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: primaryText,
          opacity: 0.85,
          lineHeight: 1.2,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

const SegmentVisual: React.FC<{
  kind: StoryVisualKind;
  isDark: boolean;
  isOrange: boolean;
  accentOrange: string;
  lightText: string;
  primaryText: string;
}> = ({ kind, isDark, isOrange, accentOrange, lightText, primaryText }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.12) * 0.05;
  const sway = Math.sin(frame * 0.09) * 8;

  if (kind === "none") return null;

  if (kind === "sun") {
    return (
      <div
        style={{
          marginTop: 48,
          transform: `scale(${pulse}) rotate(${frame * 0.6}deg)`,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <svg width="170" height="170" viewBox="0 0 160 160" fill="none">
          <circle cx="80" cy="80" r="34" fill={accentOrange} />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 80 + Math.cos(angle) * 46;
            const y1 = 80 + Math.sin(angle) * 46;
            const x2 = 80 + Math.cos(angle) * 64;
            const y2 = 80 + Math.sin(angle) * 64;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={accentOrange}
                strokeWidth="7"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      </div>
    );
  }

  if (kind === "rain_cloud") {
    return (
      <div
        style={{
          marginTop: 42,
          transform: `translateX(${sway}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <svg width="260" height="220" viewBox="0 0 260 220" fill="none">
          <path
            d="M68 128 H196 C216 128 230 113 230 95 C230 78 217 65 200 63 C194 38 171 20 144 20 C118 20 96 36 89 60 C84 58 78 57 72 57 C48 57 30 75 30 96 C30 114 46 128 68 128 Z"
            fill="#141414"
          />
          {[68, 108, 148, 188].map((x, idx) => {
            const dropOffset = ((frame * 5 + idx * 14) % 44);
            return (
              <line
                key={x}
                x1={x}
                y1={145 + dropOffset}
                x2={x - 4}
                y2={161 + dropOffset}
                stroke={isOrange ? "#FFD9C8" : accentOrange}
                strokeWidth="5"
                strokeLinecap="round"
                opacity={1 - dropOffset / 50}
              />
            );
          })}
        </svg>
      </div>
    );
  }

  if (kind === "hourglass") {
    const sandProgress = interpolate((frame % 120) / 120, [0, 1], [0, 1]);
    return (
      <div
        style={{
          marginTop: 42,
          transform: `scale(${1 + Math.sin(frame * 0.1) * 0.02})`,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <svg width="160" height="210" viewBox="0 0 160 210" fill="none">
          <line x1="30" y1="24" x2="130" y2="24" stroke={primaryText} strokeWidth="7" strokeLinecap="round" />
          <line x1="30" y1="186" x2="130" y2="186" stroke={primaryText} strokeWidth="7" strokeLinecap="round" />
          <path
            d="M42 24 L118 24 L84 105 L118 186 L42 186 L76 105 Z"
            stroke={primaryText}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <polygon
            points={`80,115 ${50 + sandProgress * 22},180 ${110 - sandProgress * 22},180`}
            fill="#F4C98C"
          />
          <line x1="80" y1="105" x2="80" y2="180" stroke={accentOrange} strokeWidth="4" />
        </svg>
      </div>
    );
  }

  if (kind === "candle") {
    const glowScale = 1 + Math.sin(frame * 0.22) * 0.08;
    return (
      <div
        style={{
          marginTop: 48,
          display: "flex",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(240,78,24,0.22) 0%, rgba(240,78,24,0) 70%)",
            transform: `scale(${glowScale})`,
            top: -50,
          }}
        />
        <svg width="140" height="240" viewBox="0 0 140 240" fill="none">
          <path
            d="M70 24 C84 44 86 64 70 76 C54 64 56 44 70 24 Z"
            fill={accentOrange}
            transform={`translate(70 50) scale(${glowScale}) translate(-70 -50)`}
          />
          <rect x="46" y="84" width="48" height="132" rx="8" fill={lightText} />
        </svg>
      </div>
    );
  }

  if (kind === "water_drops") {
    return (
      <div
        style={{
          marginTop: 44,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <svg width="260" height="190" viewBox="0 0 260 190" fill="none">
          {[
            { cx: 120, cy: 36, color: accentOrange, dy: 0 },
            { cx: 185, cy: 96, color: accentOrange, dy: 6 },
            { cx: 145, cy: 118, color: lightText, dy: -5 },
            { cx: 82, cy: 150, color: lightText, dy: 4 },
          ].map((d, i) => (
            <path
              key={i}
              d={`M${d.cx} ${d.cy + Math.sin(frame * 0.12 + i) * 5} C${d.cx} ${d.cy + Math.sin(frame * 0.12 + i) * 5} ${d.cx - 14} ${d.cy + 20 + Math.sin(frame * 0.12 + i) * 5} ${d.cx - 14} ${d.cy + 29 + Math.sin(frame * 0.12 + i) * 5} C${d.cx - 14} ${d.cy + 37 + Math.sin(frame * 0.12 + i) * 5} ${d.cx - 8} ${d.cy + 43 + Math.sin(frame * 0.12 + i) * 5} ${d.cx} ${d.cy + 43 + Math.sin(frame * 0.12 + i) * 5} C${d.cx + 8} ${d.cy + 43 + Math.sin(frame * 0.12 + i) * 5} ${d.cx + 14} ${d.cy + 37 + Math.sin(frame * 0.12 + i) * 5} ${d.cx + 14} ${d.cy + 29 + Math.sin(frame * 0.12 + i) * 5} C${d.cx + 14} ${d.cy + 20 + Math.sin(frame * 0.12 + i) * 5} ${d.cx} ${d.cy + Math.sin(frame * 0.12 + i) * 5} ${d.cx} ${d.cy + Math.sin(frame * 0.12 + i) * 5} Z`}
              fill={d.color}
            />
          ))}
        </svg>
      </div>
    );
  }

  return null;
};

const StorySegmentView: React.FC<{
  segment: StorySegment;
  props: HikayaAyyubProps;
  fontFamily: string;
}> = ({ segment, props, fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isDark = segment.bg === "dark";
  const isOrange = segment.bg === "orange";

  const bgColor = isDark
    ? props.palette.darkBg
    : isOrange
      ? props.palette.orangeBg
      : props.palette.creamBg;

  const baseTextColor = isDark || isOrange ? props.palette.lightText : props.palette.primaryText;

  // حركة كاميرا خفيفة مستمرة تمنع السكون التام وتحافظ على وضوح النص
  const cameraScale = 1 + Math.sin(frame * 0.035) * 0.014;
  const cameraY = Math.cos(frame * 0.03) * 8;

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showVerseCard = segment.visual === "verse_frame";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        direction: "rtl",
        fontFamily,
        opacity: fadeOut,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "290px 52px 110px",
          transform: `scale(${cameraScale}) translateY(${cameraY}px)`,
        }}
      >
        {showVerseCard && (
          <div style={{ marginBottom: 14 }}>
            <svg width="110" height="44" viewBox="0 0 110 44" fill="none">
              <path
                d="M42 8 C26 8 16 18 16 30 C16 37 22 41 30 41 C23 38 20 33 20 27 C20 18 28 11 42 8 Z"
                fill={props.palette.accentOrange}
              />
              <polygon
                points="76,12 79,19 87,19 81,24 83,32 76,27 69,32 71,24 65,19 73,19"
                fill={props.palette.accentOrange}
              />
            </svg>
          </div>
        )}

        <div
          style={{
            width: "100%",
            minHeight: showVerseCard ? 660 : undefined,
            backgroundColor: showVerseCard
              ? isDark
                ? props.palette.creamBg
                : "transparent"
              : "transparent",
            border: showVerseCard
              ? `4px solid ${props.palette.accentOrange}`
              : "none",
            borderRadius: showVerseCard ? 36 : 0,
            padding: showVerseCard ? "44px 32px" : "12px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: showVerseCard ? "flex-start" : "center",
            gap: 18,
          }}
        >
          {segment.lines.map((line, index) => {
            const visible = frame >= line.startOffsetFrames;
            const pop = spring({
              frame: Math.max(0, frame - line.startOffsetFrames),
              fps,
              config: { damping: 14, stiffness: 180 },
            });

            const fontSize =
              line.size === "lg" ? 92 : line.size === "sm" ? 48 : 60;

            const color = showVerseCard && isDark
              ? line.highlight
                ? props.palette.accentOrange
                : line.muted
                  ? props.palette.mutedText
                  : props.palette.primaryText
              : line.highlight
                ? isOrange
                  ? props.palette.lightText
                  : props.palette.accentOrange
                : line.muted
                  ? props.palette.mutedText
                  : baseTextColor;

            return (
              <div
                key={`${line.text}-${index}`}
                style={{
                  position: "relative",
                  display: "inline-block",
                  opacity: visible ? 1 : 0,
                  fontSize,
                  fontWeight: line.size === "lg" ? 900 : 800,
                  lineHeight: 1.32,
                  color,
                  textAlign: "center",
                  transform: `translateY(${visible ? interpolate(pop, [0, 1], [18, 0]) : 18}px) scale(${visible ? interpolate(pop, [0, 1], [0.92, 1]) : 0.92})`,
                }}
              >
                <span>{line.text}</span>
                {line.strike && visible && (
                  <div
                    style={{
                      position: "absolute",
                      left: "-4%",
                      right: "-4%",
                      top: "54%",
                      height: 6,
                      backgroundColor: props.palette.accentOrange,
                      borderRadius: 4,
                      transform: `scaleX(${interpolate(pop, [0, 1], [0, 1])})`,
                      transformOrigin: "right center",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        <SegmentVisual
          kind={segment.visual}
          isDark={isDark}
          isOrange={isOrange}
          accentOrange={props.palette.accentOrange}
          lightText={props.palette.lightText}
          primaryText={props.palette.primaryText}
        />
      </div>
    </AbsoluteFill>
  );
};

export const HikayaTemplate: React.FC<HikayaAyyubProps> = (props) => {
  const [fontHandle] = useState(() => delayRender("Loading Arabic font"));
  const fontFamily = resolveFontFamily(props.fontFamilyName);

  useEffect(() => {
    continueRender(fontHandle);
  }, [fontHandle]);

  let cursorFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: props.palette.creamBg }}>
      <TopLogoBadge
        logoSrc={props.logoSrc}
        channelName={props.channelName}
        subtitle={props.subtitle}
        creamBg={props.palette.creamBg}
        accentOrange={props.palette.accentOrange}
        primaryText={props.palette.primaryText}
        fontFamily={fontFamily}
      />

      {props.segments.map((segment) => {
        const from = cursorFrame;
        cursorFrame += segment.durationInFrames;

        return (
          <Sequence
            key={segment.id}
            from={from}
            durationInFrames={segment.durationInFrames}
          >
            <StorySegmentView
              segment={segment}
              props={props}
              fontFamily={fontFamily}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
