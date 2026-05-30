import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const LowerThird: React.FC<{
  text: string;
  accentColor: string;
}> = ({ text, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slide in from the left, hold, then slide back out near the end.
  const slideIn = spring({ frame, fps, config: { damping: 200 } });
  const slideOut = spring({
    frame: frame - 90,
    fps,
    config: { damping: 200 },
  });
  const x = interpolate(slideIn, [0, 1], [-600, 0]) +
    interpolate(slideOut, [0, 1], [0, -600]);

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        bottom: 120,
        transform: `translateX(${x}px)`,
        display: "flex",
        alignItems: "stretch",
      }}
    >
      <div style={{ width: 10, background: accentColor, borderRadius: 4 }} />
      <div
        style={{
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(6px)",
          padding: "18px 34px",
          marginLeft: 14,
          borderRadius: 8,
        }}
      >
        <span
          style={{
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: 44,
            fontWeight: 600,
            color: "white",
            letterSpacing: 1,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
