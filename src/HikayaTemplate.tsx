import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { HikayaBeat, HikayaProps, VisualIconKey } from "./episodeProps";

const KeywordIllustration: React.FC<{
  icon: VisualIconKey;
  accentColor: string;
  strokeColor: string;
}> = ({ icon, accentColor, strokeColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProgress = interpolate(frame, [4, 34], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const popScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  const floatY = Math.sin(frame * 0.09) * 7;
  const dashArray = 440;

  if (icon === "none") return null;

  return (
    <div
      style={{
        transform: `translateY(${floatY}px) scale(${interpolate(popScale, [0, 1], [0.8, 1])})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 260,
        height: 260,
        borderRadius: 40,
        backgroundColor: "rgba(176, 125, 79, 0.12)",
        border: `2px solid ${accentColor}45`,
      }}
    >
      <svg
        width="184"
        height="184"
        viewBox="0 0 180 180"
        fill="none"
        strokeDasharray={dashArray}
        strokeDashoffset={drawProgress * dashArray}
      >
        {icon === "mountain" && (
          <>
            <path
              d="M18 142 L68 56 L102 106 L124 74 L162 142 Z"
              stroke={strokeColor}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M68 56 L55 82 L68 76 L81 82 Z"
              stroke={accentColor}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <line
              x1="12"
              y1="148"
              x2="168"
              y2="148"
              stroke={accentColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        )}

        {icon === "sun" && (
          <>
            <circle
              cx="90"
              cy="92"
              r="34"
              stroke={accentColor}
              strokeWidth="5"
            />
            <line x1="90" y1="22" x2="90" y2="42" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
            <line x1="90" y1="142" x2="90" y2="162" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
            <line x1="20" y1="92" x2="40" y2="92" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
            <line x1="140" y1="92" x2="160" y2="92" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
            <line x1="40" y1="42" x2="54" y2="56" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
            <line x1="126" y1="128" x2="140" y2="142" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
            <line x1="140" y1="42" x2="126" y2="56" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
            <line x1="54" y1="128" x2="40" y2="142" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
          </>
        )}

        {icon === "key" && (
          <>
            <circle
              cx="56"
              cy="90"
              r="28"
              stroke={accentColor}
              strokeWidth="5"
            />
            <circle
              cx="56"
              cy="90"
              r="9"
              stroke={strokeColor}
              strokeWidth="4"
            />
            <line x1="84" y1="90" x2="152" y2="90" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
            <line x1="126" y1="90" x2="126" y2="116" stroke={accentColor} strokeWidth="5" strokeLinecap="round" />
            <line x1="146" y1="90" x2="146" y2="112" stroke={accentColor} strokeWidth="5" strokeLinecap="round" />
          </>
        )}

        {icon === "heart" && (
          <path
            d="M90 146 C90 146 32 108 32 66 C32 45 48 32 66 32 C78 32 86 39 90 47 C94 39 102 32 114 32 C132 32 148 45 148 66 C148 108 90 146 90 146 Z"
            stroke={accentColor}
            strokeWidth="5"
            strokeLinejoin="round"
          />
        )}

        {icon === "compass" && (
          <>
            <circle cx="90" cy="90" r="54" stroke={strokeColor} strokeWidth="5" />
            <polygon
              points="90,46 104,90 90,134 76,90"
              stroke={accentColor}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>
    </div>
  );
};

const WordByWordCameraText: React.FC<{
  text: string;
  startFrame: number;
  framesPerWord?: number;
  fontSize: number;
  fontWeight?: number;
  color: string;
  highlightColor: string;
  keyword?: string;
}> = ({
  text,
  startFrame,
  framesPerWord = 5,
  fontSize,
  fontWeight = 800,
  color,
  highlightColor,
  keyword,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.trim().split(/\s+/).filter(Boolean);

  const rawActiveIndex = Math.max(
    0,
    Math.min(
      words.length - 1,
      Math.floor((frame - startFrame) / Math.max(1, framesPerWord))
    )
  );

  const cameraProgress = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const normalizedProgress =
    words.length > 1 ? rawActiveIndex / (words.length - 1) : 0.5;
  const cameraPanX =
    interpolate(normalizedProgress, [0, 1], [16, -16]) * cameraProgress;
  const cameraZoom = 1.02 + Math.sin((frame - startFrame) * 0.07) * 0.015;

  return (
    <div
      style={{
        overflow: "hidden",
        padding: "10px 8px",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px 16px",
          transform: `scale(${cameraZoom}) translateX(${cameraPanX}px)`,
          transformOrigin: "center center",
        }}
      >
        {words.map((word, index) => {
          const wordAppearFrame = startFrame + index * framesPerWord;
          const isVisible = frame >= wordAppearFrame;
          const isCurrent =
            frame >= wordAppearFrame &&
            frame < wordAppearFrame + framesPerWord * 1.6;
          const isKeyword =
            Boolean(keyword) &&
            word.replace(/[^\u0600-\u06FF]/g, "").includes(keyword!);

          const pop = spring({
            frame: Math.max(0, frame - wordAppearFrame),
            fps,
            config: { damping: 11, stiffness: 220, mass: 0.7 },
          });

          const scale = !isVisible
            ? 0.4
            : isCurrent
              ? interpolate(pop, [0, 1], [0.7, 1.12])
              : interpolate(pop, [0, 1], [0.7, 1.0]);

          const translateY = !isVisible
            ? 26
            : interpolate(pop, [0, 1], [24, 0]);

          return (
            <span
              key={`${word}-${index}`}
              style={{
                display: "inline-block",
                opacity: isVisible ? 1 : 0,
                fontSize,
                fontWeight,
                lineHeight: 1.35,
                color: isKeyword || isCurrent ? highlightColor : color,
                backgroundColor: isKeyword
                  ? "rgba(176, 125, 79, 0.16)"
                  : "transparent",
                borderRadius: isKeyword ? 14 : 0,
                padding: isKeyword ? "0 10px" : "0 2px",
                transform: `translateY(${translateY}px) scale(${scale})`,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const BeatScene: React.FC<{
  beat: HikayaBeat;
  palette: HikayaProps["palette"];
}> = ({ beat, palette }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isDark = beat.theme === "dark";
  const bgColor = isDark ? palette.darkBg : palette.creamBg;
  const textColor = isDark ? palette.lightText : palette.primaryText;
  const subColor = isDark ? "rgba(253, 248, 240, 0.78)" : palette.mutedText;

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 195 },
  });

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 7, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const bgDriftX = Math.sin(frame * 0.05) * 30;
  const bgDriftY = Math.cos(frame * 0.04) * 24;
  const ringRotate = frame * 1.6;

  const titleWordsCount = beat.title.trim().split(/\s+/).length;
  const subtitleStartFrame = Math.min(
    durationInFrames - 28,
    10 + titleWordsCount * 5
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        direction: "rtl",
        opacity: exitOpacity,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -80,
          transform: `translate(${bgDriftX}px, ${bgDriftY}px)`,
          background: isDark
            ? "radial-gradient(circle at 75% 25%, rgba(176,125,79,0.24), transparent 55%), radial-gradient(circle at 20% 80%, rgba(176,125,79,0.14), transparent 50%)"
            : "radial-gradient(circle at 80% 20%, rgba(176,125,79,0.22), transparent 55%), radial-gradient(circle at 15% 85%, rgba(42,29,19,0.09), transparent 50%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 170,
          left: 70,
          width: 140,
          height: 140,
          borderRadius: 999,
          border: `2px dashed ${palette.accentGold}55`,
          transform: `rotate(${ringRotate}deg)`,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "110px 56px 140px",
          transform: `translateY(${interpolate(enterSpring, [0, 1], [36, 0])}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: palette.accentGold,
            color: "#FFFFFF",
            fontSize: 34,
            fontWeight: 700,
            padding: "10px 30px",
            borderRadius: 999,
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          }}
        >
          {beat.tag}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <KeywordIllustration
            icon={beat.visualIcon}
            accentColor={palette.accentGold}
            strokeColor={textColor}
          />
          {beat.keyword && (
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: palette.accentGold,
              }}
            >
              ✦ {beat.keyword}
            </div>
          )}
        </div>

        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <WordByWordCameraText
            text={beat.title}
            startFrame={5}
            framesPerWord={5}
            fontSize={64}
            fontWeight={800}
            color={textColor}
            highlightColor={palette.accentGold}
            keyword={beat.keyword}
          />

          {beat.subtitle && (
            <WordByWordCameraText
              text={beat.subtitle}
              startFrame={subtitleStartFrame}
              framesPerWord={5}
              fontSize={38}
              fontWeight={600}
              color={subColor}
              highlightColor={palette.accentGold}
            />
          )}

          {beat.bullets && beat.bullets.length > 0 && (
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                marginTop: 8,
              }}
            >
              {beat.bullets.map((bullet, idx) => {
                const bulletStart = subtitleStartFrame + idx * 24;
                return (
                  <div
                    key={bullet}
                    style={{
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(42,29,19,0.05)",
                      borderRight: `6px solid ${palette.accentGold}`,
                      borderRadius: 18,
                      padding: "16px 24px",
                    }}
                  >
                    <WordByWordCameraText
                      text={`• ${bullet}`}
                      startFrame={bulletStart}
                      framesPerWord={4}
                      fontSize={34}
                      fontWeight={700}
                      color={textColor}
                      highlightColor={palette.accentGold}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{
  props: HikayaProps;
}> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 180 },
  });

  const pulse = 1 + Math.sin(frame * 0.14) * 0.03;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: props.palette.creamBg,
        direction: "rtl",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 56px",
        gap: 28,
      }}
    >
      <div
        style={{
          transform: `scale(${interpolate(pop, [0, 1], [0.7, 1]) * pulse})`,
          width: 170,
          height: 170,
          borderRadius: 999,
          overflow: "hidden",
          border: `4px solid ${props.palette.accentGold}`,
          boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
        }}
      >
        <Img
          src={props.logoSrc}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <div
        style={{
          fontSize: 58,
          fontWeight: 800,
          color: props.palette.primaryText,
          textAlign: "center",
        }}
      >
        {props.channelName}
      </div>

      <div
        style={{
          fontSize: 34,
          color: props.palette.mutedText,
          textAlign: "center",
        }}
      >
        {props.subtitle}
      </div>

      <div
        style={{
          marginTop: 12,
          backgroundColor: props.palette.primaryText,
          color: props.palette.lightText,
          fontSize: 32,
          fontWeight: 700,
          padding: "20px 36px",
          borderRadius: 24,
          textAlign: "center",
        }}
      >
        {props.outroCta}
      </div>

      <div
        dir="ltr"
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: props.palette.accentGold,
          marginTop: 8,
        }}
      >
        {props.handle}
      </div>
    </AbsoluteFill>
  );
};

export const HikayaTemplate: React.FC<HikayaProps> = (props) => {
  let cursorFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: props.palette.creamBg }}>
      {props.audioSrc && <Audio src={props.audioSrc} volume={1} />}

      {props.beats.map((beat) => {
        const from = cursorFrame;
        cursorFrame += beat.durationInFrames;

        return (
          <Sequence
            key={beat.id}
            from={from}
            durationInFrames={beat.durationInFrames}
          >
            <BeatScene beat={beat} palette={props.palette} />
          </Sequence>
        );
      })}

      <Sequence
        from={cursorFrame}
        durationInFrames={props.outroDurationInFrames}
      >
        <OutroScene props={props} />
      </Sequence>
    </AbsoluteFill>
  );
};
