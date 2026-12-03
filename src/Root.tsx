import React from "react";
import { Composition } from "remotion";
import { HikayaTemplate, type HikayaProps } from "./HikayaTemplate";
import { episodeProps, TOTAL_FRAMES } from "./episodeProps";

(globalThis as { React?: typeof React }).React = React;

export const HikayaAllImanStory: React.FC<HikayaProps> = (props) => {
  return <HikayaTemplate {...props} />;
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HikayaAlImanStory"
      component={HikayaAllImanStory}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={episodeProps}
    />
  );
};
