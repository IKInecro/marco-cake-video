import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { drift } from "./ui";

export type GhostColor = "pink" | "blue" | "yellow" | "green";

export const Ghost: React.FC<{
  width?: number;
  color?: GhostColor;
  glitch?: number;
  flip?: boolean;
  bob?: number;
  style?: React.CSSProperties;
}> = ({ width = 260, color = "pink", glitch = 0, flip = false, bob = 8, style }) => {
  const frame = useCurrentFrame();
  const tick = Math.floor(frame / 2);
  const seed = Math.sin(tick * 7.13) * 9871.31;
  const rnd = seed - Math.floor(seed);
  const active = glitch > 0 && rnd > 0.42;
  const jx = active ? (rnd - 0.5) * 16 * glitch : 0;
  const jy = active ? (Math.sin(tick * 3.1) * 5 * glitch) : 0;
  const sliceA = (frame * 7.3) % 100;
  const sliceB = (frame * 11.7 + 40) % 100;
  const t = frame * 0.055;

  const img = (extra: React.CSSProperties, shiftX = 0, shiftY = 0) => (
    <Img
      key={`${shiftX}-${shiftY}`}
      src={staticFile(`ghost-${color}.png`)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        imageRendering: "pixelated",
        transform: `translate(${shiftX}px, ${shiftY}px)`,
        ...extra,
      }}
    />
  );

  return (
    <div
      style={{
        width,
        aspectRatio: "1 / 1",
        position: "relative",
        transform: `translateY(${drift(frame, bob, 0.055)}px) scaleX(${flip ? -1 : 1}) translate(${jx}px, ${jy}px) rotate(${drift(frame, 1.4, 0.03, 1)}deg)`,
        ...style,
      }}
    >
      {img({}, 0, 0)}
      {active && (
        <>
          {img(
            {
              filter: `drop-shadow(${-7 * glitch}px 0 0 rgba(255,77,141,0.9))`,
              mixBlendMode: "multiply",
              opacity: 0.9,
            },
            -3 * glitch,
            0,
          )}
          {img(
            {
              filter: `drop-shadow(${7 * glitch}px 0 0 rgba(0,56,255,0.85))`,
              mixBlendMode: "multiply",
              opacity: 0.85,
            },
            3 * glitch,
            0,
          )}
        </>
      )}
      {active && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            clipPath: `inset(${sliceA}% 0 ${Math.max(0, 100 - sliceA - 9)}% 0)`,
            transform: `translateX(${(rnd - 0.5) * 26 * glitch}px)`,
          }}
        >
          {img({}, 0, 0)}
        </div>
      )}
      {active && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            clipPath: `inset(${sliceB}% 0 ${Math.max(0, 100 - sliceB - 5)}% 0)`,
            transform: `translateX(${(0.5 - rnd) * 20 * glitch}px)`,
          }}
        >
          {img({}, 0, 0)}
        </div>
      )}
      {glitch > 0.6 && active && (
        <div
          style={{
            position: "absolute",
            left: "8%",
            right: "8%",
            top: `${sliceA}%`,
            height: 3,
            background: "rgba(255,255,255,0.85)",
            mixBlendMode: "screen",
          }}
        />
      )}
      <div style={{ display: "none" }}>{t}</div>
    </div>
  );
};
