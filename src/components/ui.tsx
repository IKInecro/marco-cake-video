import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, F, NEO } from "../theme";

/* ---------- motion ---------- */

export const SOFT = { damping: 20, stiffness: 105, mass: 0.95 };
export const SNAP = { damping: 12, stiffness: 210, mass: 0.6 };
export const SLAM = { damping: 9, stiffness: 260, mass: 0.55 };

export const enter = (frame: number, fps: number, delay = 0, config: object = SOFT) =>
  spring({ frame: frame - delay, fps, config });

export const pop = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: SNAP });

export const slam = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: SLAM });

export const drift = (frame: number, amp = 6, speed = 0.04, phase = 0) =>
  Math.sin(frame * speed + phase) * amp;

export const useStagger = (count: number, delay = 0, step = 4) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return Array.from({ length: count }, (_, i) => enter(frame, fps, delay + i * step));
};

/* ---------- backdrop ---------- */

export const Grain: React.FC<{ opacity?: number; blend?: "multiply" | "normal" }> = ({
  opacity = 0.32,
  blend = "multiply",
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url(${staticFile("grain.png")})`,
        backgroundPosition: `${(frame * 13) % 220}px ${(frame * 21) % 220}px`,
        backgroundSize: "220px 220px",
        opacity,
        mixBlendMode: blend,
        pointerEvents: "none",
        zIndex: 80,
      }}
    />
  );
};

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.22 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(120% 95% at 50% 45%, transparent 52%, rgba(17,17,17,${strength}) 100%)`,
      pointerEvents: "none",
      zIndex: 79,
    }}
  />
);

export const Bg: React.FC<{
  color?: string;
  grid?: boolean;
  grain?: boolean;
  driftGrid?: boolean;
  children?: React.ReactNode;
}> = ({ color = C.paper, grid = true, grain = true, driftGrid = true, children }) => {
  const frame = useCurrentFrame();
  const off = driftGrid ? (frame * 0.35) % 48 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: color, overflow: "hidden" }}>
      {grid && (
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            backgroundPosition: `${off}px ${off * 0.6}px`,
          }}
        />
      )}
      {children}
      {grain && <Grain />}
      <Vignette />
    </AbsoluteFill>
  );
};

/* ---------- type ---------- */

export const Title: React.FC<{
  text: string;
  size: number;
  color?: string;
  weight?: number;
  font?: string;
  amount?: number;
  style?: React.CSSProperties;
  uppercase?: boolean;
  align?: "left" | "center";
}> = ({
  text,
  size,
  color = C.ink,
  weight = 700,
  font = F.display,
  amount = 0.6,
  style,
  uppercase = true,
  align = "left",
}) => {
  const frame = useCurrentFrame();
  const tick = Math.floor(frame / 2);
  const seed = Math.sin(tick * 12.9898) * 43758.5453;
  const unit = Math.max(2, size * 0.016);
  const jitter = (seed - Math.floor(seed) - 0.5) * unit * 1.4 * amount;
  const burst = Math.sin(tick * 1.31) > 0.84;
  const dx = (burst ? unit * 3.2 : unit * 1.1) * amount;
  const sliceY = (frame * 3.7) % 100;

  const base: React.CSSProperties = {
    fontFamily: font,
    fontWeight: weight,
    fontSize: size,
    lineHeight: 0.9,
    letterSpacing: "-0.015em",
    color,
    textTransform: uppercase ? "uppercase" : "none",
    display: "inline-block",
    whiteSpace: "pre",
    position: "relative",
    textAlign: align,
  };

  return (
    <span style={{ position: "relative", display: "inline-block", ...style }}>
      <span
        aria-hidden
        style={{
          ...base,
          position: "absolute",
          left: dx,
          top: size * 0.012,
          color: C.pink,
          opacity: 0.55,
          zIndex: 0,
        }}
      >
        {text}
      </span>
      <span
        aria-hidden
        style={{
          ...base,
          position: "absolute",
          left: -dx,
          top: -size * 0.01,
          color: C.blue,
          opacity: 0.45,
          zIndex: 0,
        }}
      >
        {text}
      </span>
      <span style={{ ...base, position: "relative", zIndex: 2, transform: `translateX(${jitter}px)` }}>
        {text}
      </span>
      {burst && (
        <span
          aria-hidden
          style={{
            ...base,
            position: "absolute",
            left: 0,
            top: 0,
            color: C.yellow,
            opacity: 0.9,
            zIndex: 3,
            clipPath: `inset(${sliceY}% 0 ${Math.max(0, 100 - sliceY - 6)}% 0)`,
            transform: `translateX(${-dx}px)`,
          }}
        >
          {text}
        </span>
      )}
    </span>
  );
};

export const Kicker: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({
  children,
  color = C.ink,
  style,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      fontFamily: F.mono,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color,
      ...style,
    }}
  >
    <span style={{ width: 34, height: 3, background: color, display: "inline-block" }} />
    {children}
  </div>
);

export const Marker: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({
  children,
  color = C.yellow,
  size = 1,
}) => (
  <span style={{ position: "relative", display: "inline-block", zIndex: 1 }}>
    <span
      aria-hidden
      style={{
        position: "absolute",
        left: -6 * size,
        right: -6 * size,
        bottom: 4 * size,
        height: 18 * size,
        background: color,
        zIndex: -1,
        transform: "rotate(-0.6deg)",
      }}
    />
    {children}
  </span>
);

export const Underline: React.FC<{ width?: number; color?: string; height?: number }> = ({
  width = 150,
  color = C.ink,
  height = 12,
}) => <div style={{ width, height, background: color, marginTop: 10 }} />;

/* ---------- pieces ---------- */

export const NeoBox: React.FC<{
  children?: React.ReactNode;
  style?: React.CSSProperties;
  bg?: string;
  shadow?: number;
  border?: number;
  radius?: number;
}> = ({ children, style, bg = C.white, shadow = 8, border = 3, radius = NEO.radius }) => (
  <div
    style={{
      backgroundColor: bg,
      border: `${border}px solid ${C.ink}`,
      boxShadow: `${shadow}px ${shadow}px 0px ${C.ink}`,
      borderRadius: radius,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Sticker: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  rotate?: number;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, bg = C.yellow, color = C.ink, rotate = -6, size = 26, style }) => (
  <div
    style={{
      display: "inline-block",
      padding: "8px 18px",
      backgroundColor: bg,
      color,
      border: `3px solid ${C.ink}`,
      boxShadow: `5px 5px 0 ${C.ink}`,
      fontFamily: F.mono,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      transform: `rotate(${rotate}deg)`,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{ children: React.ReactNode; bg?: string; size?: number; style?: React.CSSProperties }> = ({
  children,
  bg = C.white,
  size = 20,
  style,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "4px 14px",
      background: bg,
      border: `2px solid ${C.ink}`,
      borderRadius: 999,
      fontFamily: F.mono,
      fontWeight: 700,
      fontSize: size,
      color: C.ink,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Price: React.FC<{
  value: number;
  bg?: string;
  size?: number;
  prefix?: string;
  style?: React.CSSProperties;
}> = ({ value, bg = C.yellow, size = 60, prefix = "Rp", style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = enter(frame, fps, 4);
  const shown = Math.round(interpolate(p, [0, 1], [0, value]) / 500) * 500;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        gap: 4,
        backgroundColor: bg,
        border: `4px solid ${C.ink}`,
        boxShadow: `7px 7px 0 ${C.ink}`,
        borderRadius: 999,
        padding: `${size * 0.1}px ${size * 0.42}px`,
        fontFamily: F.mono,
        fontWeight: 800,
        fontSize: size,
        color: C.ink,
        whiteSpace: "nowrap",
        transform: `scale(${0.8 + p * 0.2})`,
        opacity: Math.min(1, p * 2),
        ...style,
      }}
    >
      <span style={{ fontSize: size * 0.55, opacity: 0.7 }}>{prefix}</span>
      {shown.toLocaleString("id-ID")}
    </div>
  );
};

export const Marquee: React.FC<{
  items: string[];
  bg?: string;
  color?: string;
  size?: number;
  speed?: number;
  reverse?: boolean;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ items, bg = C.pink, color = C.white, size = 34, speed = 3.2, reverse = false, rotate = 0, style }) => {
  const frame = useCurrentFrame();
  const text = items.join("   ·   ") + "   ·   ";
  const offset = ((frame * speed) % 900) * (reverse ? -1 : 1);
  return (
    <div
      style={{
        width: "110%",
        marginLeft: "-5%",
        backgroundColor: bg,
        borderTop: `3px solid ${C.ink}`,
        borderBottom: `3px solid ${C.ink}`,
        overflow: "hidden",
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          transform: `translateX(${offset}px)`,
          whiteSpace: "nowrap",
          padding: `${size * 0.28}px 0`,
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              fontFamily: F.display,
              fontWeight: 700,
              fontSize: size,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color,
              paddingRight: 60,
            }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export const CropMarks: React.FC<{ inset?: number; color?: string }> = ({ inset = 34, color = C.ink }) => {
  const corner = (style: React.CSSProperties) => (
    <div style={{ position: "absolute", width: 34, height: 34, ...style }}>
      <div style={{ position: "absolute", inset: 0, borderLeft: `3px solid ${color}`, borderTop: `3px solid ${color}` }} />
    </div>
  );
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 60 }}>
      {corner({ left: inset, top: inset })}
      {corner({ right: inset, top: inset, transform: "rotate(90deg)" })}
      {corner({ right: inset, bottom: inset, transform: "rotate(180deg)" })}
      {corner({ left: inset, bottom: inset, transform: "rotate(270deg)" })}
    </AbsoluteFill>
  );
};

export const PixelHeart: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({
  size = 78,
  color = C.pink,
  style,
}) => (
  <svg width={size} height={(size / 12) * 11} viewBox="0 0 12 11" style={style}>
    {[
      [1, 2], [2, 1], [3, 0], [4, 0], [5, 1], [6, 1], [7, 0], [8, 0], [9, 1], [10, 2],
      [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3],
      [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4],
      [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5],
      [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6],
      [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7],
      [4, 8], [5, 8], [6, 8], [7, 8],
      [5, 9], [6, 9],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width={1} height={1} fill={color} />
    ))}
  </svg>
);

export const PixelStar: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({
  size = 60,
  color = C.yellow,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 9 9" style={style}>
    {[
      [4, 0], [4, 1], [3, 2], [4, 2], [5, 2],
      [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3],
      [2, 4], [3, 4], [4, 4], [5, 4], [6, 4],
      [2, 5], [3, 5], [4, 5], [5, 5], [6, 5],
      [1, 6], [2, 6], [3, 6], [5, 6], [6, 6], [7, 6],
      [1, 7], [7, 7],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width={1} height={1} fill={color} />
    ))}
  </svg>
);

export const Scanlines: React.FC<{ opacity?: number }> = ({ opacity = 0.1 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      opacity,
      backgroundImage:
        "repeating-linear-gradient(0deg, rgba(0,0,0,0.65) 0px, rgba(0,0,0,0.65) 2px, transparent 2px, transparent 5px)",
      zIndex: 78,
    }}
  />
);

/* ---------- audio ---------- */

export const Sfx: React.FC<{ name: string; at: number; volume?: number; rate?: number }> = ({
  name,
  at,
  volume = 0.55,
  rate = 1,
}) => (
  <Sequence from={at} durationInFrames={300} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} playbackRate={rate} />
  </Sequence>
);

export const Flash: React.FC<{ at: number; color?: string; duration?: number }> = ({
  at,
  color = C.ink,
  duration = 5,
}) => {
  const frame = useCurrentFrame();
  const f = frame - at;
  if (f < 0 || f > duration) return null;
  const o = interpolate(f, [0, 1.5, duration], [0, 0.9, 0]);
  return <AbsoluteFill style={{ backgroundColor: color, opacity: o, zIndex: 90 }} />;
};

export const CaptionBar: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  delay?: number;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, bg = C.ink, color = C.white, delay = 0, size = 30, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = enter(frame, fps, delay);
  return (
    <div
      style={{
        display: "inline-block",
        backgroundColor: bg,
        color,
        fontFamily: F.mono,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: "0.08em",
        padding: "10px 18px",
        border: `3px solid ${C.ink}`,
        boxShadow: NEO.shadow,
        transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
        opacity: p,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ---------- editorial bits ---------- */

export const Step: React.FC<{ n: string; total?: string; label: string; color?: string }> = ({
  n,
  total = "05",
  label,
  color = C.ink,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: F.mono }}>
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        borderRadius: 999,
        backgroundColor: color,
        color: color === C.yellow ? C.ink : C.white,
        border: `3px solid ${C.ink}`,
        fontWeight: 800,
        fontSize: 18,
      }}
    >
      {n}
    </span>
    <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: "0.14em", textTransform: "uppercase" }}>
      {label}
    </span>
    <span style={{ fontWeight: 700, fontSize: 15, color: "#9CA3AF" }}>/ {total}</span>
  </div>
);

export const Tick: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({
  children,
  color = C.green,
  size = 20,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <span
      style={{
        width: size + 6,
        height: size + 6,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: color,
        color: C.white,
        border: `2px solid ${C.ink}`,
        borderRadius: 6,
        fontFamily: F.mono,
        fontWeight: 800,
        fontSize: size * 0.8,
        lineHeight: 1,
      }}
    >
      ✓
    </span>
    <span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: size, letterSpacing: "0.02em" }}>
      {children}
    </span>
  </div>
);

export const Speak: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  tail?: "left" | "bottom" | "none";
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ children, bg = C.white, color = C.ink, tail = "left", rotate = -1.5, style }) => (
  <div
    style={{
      position: "relative",
      display: "inline-block",
      background: bg,
      color,
      border: `4px solid ${C.ink}`,
      borderRadius: 22,
      boxShadow: `8px 8px 0 ${C.ink}`,
      padding: "16px 26px",
      transform: `rotate(${rotate}deg)`,
      ...style,
    }}
  >
    {children}
    {tail === "left" && (
      <span
        style={{
          position: "absolute",
          left: -22,
          top: "38%",
          width: 0,
          height: 0,
          borderTop: "16px solid transparent",
          borderBottom: "16px solid transparent",
          borderRight: `24px solid ${C.ink}`,
        }}
      />
    )}
    {tail === "left" && (
      <span
        style={{
          position: "absolute",
          left: -14,
          top: "42%",
          width: 0,
          height: 0,
          borderTop: "10px solid transparent",
          borderBottom: "10px solid transparent",
          borderRight: `16px solid ${bg}`,
        }}
      />
    )}
    {tail === "bottom" && (
      <span
        style={{
          position: "absolute",
          left: 54,
          bottom: -22,
          width: 0,
          height: 0,
          borderLeft: "16px solid transparent",
          borderRight: "16px solid transparent",
          borderTop: `24px solid ${C.ink}`,
        }}
      />
    )}
  </div>
);

export const Arrow: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  flip?: boolean;
  style?: React.CSSProperties;
}> = ({ width = 150, height = 90, color = C.ink, flip = false, style }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 150 90"
    style={{ transform: flip ? "scaleX(-1)" : undefined, ...style }}
  >
    <path
      d="M6 14 C 44 6, 92 18, 108 52"
      fill="none"
      stroke={color}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path d="M96 40 L112 56 L126 38" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
