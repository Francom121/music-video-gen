import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  staticFile,
} from "remotion";
import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { LowerThird } from "../components/LowerThird";
import { AnimatedGradient } from "../components/AnimatedGradient";

// Props are editable live in the Remotion Studio right-hand panel.
export const overlaySchema = z.object({
  // Filename inside remotion/public/ (e.g. "my-clip.mp4"), or null for a
  // generated gradient background while you build the graphics.
  backgroundSrc: z.string().nullable(),
  title: z.string(),
  subtitle: z.string(),
  accentColor: zColor(),
});

export const MotionGraphicsOverlay: React.FC<
  z.infer<typeof overlaySchema>
> = ({ backgroundSrc, title, subtitle, accentColor }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* --- Background layer: your footage, or a gradient fallback --- */}
      {backgroundSrc ? (
        <OffthreadVideo src={staticFile(backgroundSrc)} />
      ) : (
        <AnimatedGradient accentColor={accentColor} />
      )}

      {/* --- Motion-graphics layers on top --- */}
      <Sequence from={15} name="Title">
        <AnimatedTitle title={title} accentColor={accentColor} />
      </Sequence>

      <Sequence from={60} name="Lower third">
        <LowerThird text={subtitle} accentColor={accentColor} />
      </Sequence>
    </AbsoluteFill>
  );
};
