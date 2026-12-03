import React from "react";
import { Composition } from "remotion";
import { HikayaProps, HikayaTemplate } from "./HikayaTemplate";
import { episodeProps } from "./episodeProps";

const FPS = 30;
const OUTRO_FRAMES = 105;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition<HikayaProps>
      id="HikayaAlImanStory"
      component={HikayaTemplate}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={episodeProps}
      calculateMetadata={({ props }) => {
        const totalBeats = props.beats.reduce(
          (acc, beat) => acc + beat.durationInFrames,
          0
        );
        return {
          durationInFrames: totalBeats + OUTRO_FRAMES,
        };
      }}
    />
  );
};
