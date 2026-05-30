import React from "react";
import { Composition } from "remotion";
import { z } from "zod";
import {
  MotionGraphicsOverlay,
  overlaySchema,
} from "./compositions/MotionGraphicsOverlay";

// Project-wide video defaults. Change here to retarget every composition.
const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/*
        MotionGraphicsOverlay: drops animated titles + a lower-third on top of
        your source video. Put your file in remotion/public/ and set
        `backgroundSrc` to its filename (e.g. "my-clip.mp4"). Leave it null to
        preview the graphics over an animated gradient instead.
      */}
      <Composition
        id="MotionGraphicsOverlay"
        component={MotionGraphicsOverlay}
        durationInFrames={FPS * 8}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={overlaySchema}
        defaultProps={
          {
            backgroundSrc: null,
            title: "WATCH THE SKY",
            subtitle: "Official Music Video",
            accentColor: "#5b8cff",
          } satisfies z.infer<typeof overlaySchema>
        }
      />
    </>
  );
};
