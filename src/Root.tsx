import React from "react";
import { Composition } from "remotion";
import { HikayaTemplate } from "./HikayaTemplate";
import {
  episodeProps,
  FPS,
  TOTAL_FRAMES,
  type HikayaAyyubProps,
} from "./episodeProps";

(globalThis as { React?: typeof React }).React = React;

export const HikayaAlImanStory: React.FC<HikayaAyyubProps> = (props) => {
  return <HikayaTemplate {...props} />;
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HikayaAlImanStory"
      component={HikayaAlImanStory}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={episodeProps}
    />
  );
};
