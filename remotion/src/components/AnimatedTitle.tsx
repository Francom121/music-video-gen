import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const AnimatedTitle: React.FC<{
  title: string;
  accentColor: string;
}> = ({ title, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Springy pop-in for the whole title block.
  const enter = spring({ frame, fps, config: { damping: 200 } });
  const translateY = interpolate(enter, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          opacity: enter,
          transform: `translateY(${translateY}px)`,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: 130,
            fontWeight: 800,
            letterSpacing: 8,
            color: "white",
            textShadow: "0 8px 40px rgba(0,0,0,0.6)",
          }}
        >
          {/* Per-letter stagger for a cleaner reveal */}
          {title.split("").map((char, i) => {
            const letter = spring({
              frame: frame - i * 2,
              fps,
              config: { damping: 200 },
            });
            return (
              <span
                key={`${char}-${i}`}
                style={{
                  display: "inline-block",
                  opacity: letter,
                  transform: `translateY(${interpolate(
                    letter,
                    [0, 1],
                    [30, 0]
                  )}px)`,
                  whiteSpace: "pre",
                }}
              >
                {char}
              </span>
            );
          })}
        </h1>
        <div
          style={{
            marginTop: 24,
            height: 6,
            width: interpolate(enter, [0, 1], [0, 360]),
            background: accentColor,
            borderRadius: 3,
            marginInline: "auto",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
