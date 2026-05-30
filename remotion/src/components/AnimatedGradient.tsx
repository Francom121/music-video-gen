import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Placeholder background used when no source video is set, so you can build
// and preview the motion graphics before dropping in real footage.
export const AnimatedGradient: React.FC<{ accentColor: string }> = ({
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const angle = interpolate(frame, [0, 240], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${angle}deg, #0b1020, ${accentColor}33, #0b1020)`,
      }}
    />
  );
};
