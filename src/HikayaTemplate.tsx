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
  const bgColor =
    variant === "dark" ? darkBg : variant === "warm" ? "#EBD8BE" : lightBg;
  const textColor = variant === "dark" ? "#F7F2EA" : primaryDark;
  const badgeBg = variant === "dark" ? accentGold : primaryDark;

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const titleY = interpolate(titleSpring, [0, 1], [32, 0]);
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
        padding: 64,
        fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif",
        justifyContent: "space-between",
      }}
    >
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
                width: 68,
                height: 68,
                borderRadius: "50%",
                objectFit: "cover",
                border: `2px solid ${accentGold}`,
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
              padding: "10px 24px",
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
          gridTemplateColumns: hasSidePanel ? "1.1fr 0.9fr" : "1fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: hasSidePanel ? 54 : 66,
              lineHeight: 1.3,
              fontWeight: 800,
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
            }}
          >
            {beat.headline}
          </h1>

          {beat.subtext && (
            <p
              style={{
                marginTop: 22,
                marginBottom: 0,
                fontSize: 30,
                lineHeight: 1.5,
                color: variant === "dark" ? "#E3D8C8" : primaryDark,
                opacity: interpolate(frame, [16, 32], [0, 0.92], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {beat.subtext}
            </p>
          )}
        </div>

        {hasSidePanel && (
          <div
            style={{
              backgroundColor: variant === "dark" ? "#261D17" : "#FFFDF9",
              border: `2px solid ${accentGold}`,
              borderRadius: 24,
              padding: 36,
              display: "flex",
              flexDirection: "column",
              gap: 20,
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
                    fontSize: 56,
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
                      fontSize: 24,
                      fontWeight: 700,
                      marginTop: 8,
                      lineHeight: 1.4,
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
                        alignItems: "center",
                        gap: 12,
                        fontSize: 25,
                        fontWeight: 700,
                        opacity: interpolate(itemSpring, [0, 0.3], [0, 1], {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        }),
                        transform: `translateX(${interpolate(
                          itemSpring,
                          [0, 1],
                          [35, 0]
                        )}px)`,
                      }}
                    >
                      <span style={{ color: accentGold, fontSize: 28 }}>✦</span>
                      <span>{point}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 20,
          opacity: 0.7,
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
            fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif",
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
              fontWeight: 600,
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
          <div style={{ marginTop: 14, fontSize: 22, opacity: 0.75 }}>
            {handle}
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
