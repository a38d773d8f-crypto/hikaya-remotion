import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface HikayaBeat {
  id: string;
  headline: string;
  subtext?: string;
  badgeText?: string;
  statValue?: string;
  statLabel?: string;
  points?: string[];
  variant?: "light" | "dark" | "warm";
  durationInFrames: number;
}

export interface HikayaProps {
  channelName: string;
  subtitle: string;
  handle: string;
  outroCta: string;
  logoSrc?: string;
  primaryDark: string;
  accentGold: string;
  lightBg: string;
  darkBg: string;
  beats: HikayaBeat[];
}

const ArabicFontLoader: React.FC = () => (
  <link
    href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Tajawal:wght@500;700;800&display=swap"
    rel="stylesheet"
  />
);

const GeometricGraphic: React.FC<{
  accentGold: string;
  primaryDark: string;
  isDark: boolean;
}> = ({ accentGold, primaryDark, isDark }) => {
  const frame = useCurrentFrame();
  const slowRotate = interpolate(frame, [0, 300], [0, 45]);
  const gentlePulse = 1 + Math.sin(frame / 14) * 0.03;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 210,
        borderRadius: 20,
        backgroundColor: isDark ? "#241B15" : "#FBF6EE",
        border: `1.5px solid ${accentGold}66`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <svg
        width="180"
        height="180"
        viewBox="0 0 180 180"
        style={{
          transform: `scale(${gentlePulse})`,
        }}
      >
        <g
          transform={`translate(90, 90) rotate(${slowRotate})`}
          stroke={accentGold}
          strokeWidth="2"
          fill="none"
          opacity="0.65"
        >
          <rect x="-52" y="-52" width="104" height="104" rx="10" />
          <rect
            x="-52"
            y="-52"
            width="104"
            height="104"
            rx="10"
            transform="rotate(45)"
          />
        </g>

        <circle
          cx="90"
          cy="90"
          r="34"
          fill={isDark ? "#33261D" : "#EFE2CE"}
          stroke={accentGold}
          strokeWidth="2.5"
        />

        <path
          d="M90 64 L96 82 L114 88 L96 94 L90 112 L84 94 L66 88 L84 82 Z"
          fill={isDark ? accentGold : primaryDark}
        />
      </svg>
    </div>
  );
};

const BeatCard: React.FC<{
  beat: HikayaBeat;
  channelName: string;
  logoSrc?: string;
  primaryDark: string;
  accentGold: string;
  lightBg: string;
  darkBg: string;
}> = ({
  beat,
  channelName,
  logoSrc,
  primaryDark,
  accentGold,
  lightBg,
  darkBg,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const variant = beat.variant ?? "light";
  const isDark = variant === "dark";
  const bgColor = isDark ? darkBg : variant === "warm" ? "#EBD8BE" : lightBg;
  const textColor = isDark ? "#F7F2EA" : primaryDark;
  const badgeBg = isDark ? accentGold : primaryDark;

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  const titleY = interpolate(titleSpring, [0, 1], [28, 0]);
  const titleOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  const hasSidePanel = Boolean(
    beat.statValue || (beat.points && beat.points.length > 0)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        color: textColor,
        direction: "rtl",
        padding: 60,
        fontFamily: "'Cairo', 'Tajawal', sans-serif",
        justifyContent: "space-between",
      }}
    >
      <ArabicFontLoader />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {logoSrc && (
            <Img
              src={logoSrc}
              style={{
                width: 66,
                height: 66,
                borderRadius: "50%",
                objectFit: "cover",
                border: `2.5px solid ${accentGold}`,
              }}
            />
          )}
          <div style={{ fontSize: 28, fontWeight: 800, color: textColor }}>
            {channelName}
          </div>
        </div>

        {beat.badgeText && (
          <div
            style={{
              backgroundColor: badgeBg,
              color: "#FFFDF9",
              padding: "10px 26px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
              opacity: interpolate(frame, [5, 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {beat.badgeText}
          </div>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: hasSidePanel ? "1.12fr 0.88fr" : "1.25fr 0.75fr",
          gap: 44,
          alignItems: "center",
        }}
      >
        <div style={{ textAlign: "right" }}>
          <h1
            style={{
              margin: 0,
              fontSize: hasSidePanel ? 52 : 62,
              lineHeight: 1.32,
              fontWeight: 900,
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
            }}
          >
            {beat.headline}
          </h1>

          {beat.subtext && (
            <p
              style={{
                marginTop: 20,
                marginBottom: 0,
                fontSize: 29,
                lineHeight: 1.55,
                fontWeight: 600,
                color: isDark ? "#E3D8C8" : primaryDark,
                opacity: interpolate(frame, [14, 30], [0, 0.94], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {beat.subtext}
            </p>
          )}
        </div>

        {hasSidePanel ? (
          <div
            style={{
              backgroundColor: isDark ? "#261D17" : "#FFFDF9",
              border: `2px solid ${accentGold}`,
              borderRadius: 24,
              padding: 34,
              display: "flex",
              flexDirection: "column",
              gap: 20,
              textAlign: "right",
            }}
          >
            {beat.statValue && (
              <div
                style={{
                  borderBottom: `1px solid ${accentGold}55`,
                  paddingBottom: 16,
                }}
              >
                <div
                  style={{
                    fontSize: 54,
                    fontWeight: 900,
                    color: accentGold,
                    lineHeight: 1.1,
                  }}
                >
                  {beat.statValue}
                </div>
                {beat.statLabel && (
                  <div
                    style={{
                      fontSize: 23,
                      fontWeight: 700,
                      marginTop: 8,
                      lineHeight: 1.45,
                    }}
                  >
                    {beat.statLabel}
                  </div>
                )}
              </div>
            )}

            {beat.points && beat.points.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {beat.points.map((point, index) => {
                  const delay = 14 + index * 12;
                  const itemSpring = spring({
                    frame: frame - delay,
                    fps,
                    config: { damping: 14, stiffness: 160 },
                  });
                  return (
                    <div
                      key={`${point}-${index}`}
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 12,
                        fontSize: 24,
                        fontWeight: 700,
                        opacity: interpolate(itemSpring, [0, 0.3], [0, 1], {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        }),
                        transform: `translateX(${interpolate(
                          itemSpring,
                          [0, 1],
                          [30, 0]
                        )}px)`,
                      }}
                    >
                      <span
                        style={{
                          color: accentGold,
                          fontSize: 24,
                          flexShrink: 0,
                        }}
                      >
                        ✦
                      </span>
                      <span>{point}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <GeometricGraphic
            accentGold={accentGold}
            primaryDark={primaryDark}
            isDark={isDark}
          />
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 21,
          fontWeight: 700,
          opacity: 0.75,
        }}
      >
        <span>{channelName}</span>
        <span>{beat.badgeText ?? "قصص ومعلومات"}</span>
      </div>
    </AbsoluteFill>
  );
};

export const HikayaTemplate: React.FC<HikayaProps> = ({
  channelName,
  subtitle,
  handle,
  outroCta,
  logoSrc,
  primaryDark,
  accentGold,
  lightBg,
  darkBg,
  beats,
}) => {
  let cursor = 0;
  const startFrames = beats.map((b) => {
    const start = cursor;
    cursor += b.durationInFrames;
    return start;
  });

  const outroStart = cursor;
  const outroDuration = 105;

  return (
    <AbsoluteFill style={{ backgroundColor: lightBg }}>
      <ArabicFontLoader />

      {beats.map((beat, idx) => (
        <Sequence
          key={beat.id}
          from={startFrames[idx]}
          durationInFrames={beat.durationInFrames}
        >
          <BeatCard
            beat={beat}
            channelName={channelName}
            logoSrc={logoSrc}
            primaryDark={primaryDark}
            accentGold={accentGold}
            lightBg={lightBg}
            darkBg={darkBg}
          />
        </Sequence>
      ))}

      <Sequence from={outroStart} durationInFrames={outroDuration}>
        <AbsoluteFill
          style={{
            backgroundColor: lightBg,
            color: primaryDark,
            direction: "rtl",
            fontFamily: "'Cairo', 'Tajawal', sans-serif",
            justifyContent: "center",
            alignItems: "center",
            padding: 64,
            textAlign: "center",
          }}
        >
          {logoSrc && (
            <Img
              src={logoSrc}
              style={{
                width: 170,
                height: 170,
                borderRadius: "50%",
                objectFit: "cover",
                border: `4px solid ${accentGold}`,
                marginBottom: 24,
              }}
            />
          )}
          <div style={{ fontSize: 48, fontWeight: 900 }}>{channelName}</div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: accentGold,
              marginTop: 8,
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              marginTop: 28,
              backgroundColor: primaryDark,
              color: "#FFFDF9",
              padding: "16px 32px",
              borderRadius: 16,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {outroCta}
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 22,
              fontWeight: 700,
              opacity: 0.75,
            }}
          >
            {handle}
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
