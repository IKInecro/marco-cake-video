import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, F, NEO } from "../theme";

/* ---------- real site screenshots ---------- */

export const SiteShot: React.FC<{
  name: string;
  width: number;
  style?: React.CSSProperties;
}> = ({ name, width, style }) => (
  <Img
    src={staticFile(`site/${name}.png`)}
    style={{ width, display: "block", ...style }}
  />
);

/* Browser window chrome around a live page capture. */
export const Browser: React.FC<{
  width: number;
  url?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width, url = "marcocake.pages.dev", children, style }) => (
  <div
    style={{
      width,
      border: `4px solid ${C.ink}`,
      boxShadow: `18px 18px 0 ${C.ink}`,
      backgroundColor: C.white,
      overflow: "hidden",
      borderRadius: 10,
      ...style,
    }}
  >
    <div
      style={{
        height: 54,
        borderBottom: `3px solid ${C.ink}`,
        backgroundColor: "#F3F4F6",
        display: "flex",
        alignItems: "center",
        padding: "0 18px",
        gap: 10,
      }}
    >
      {[C.pink, C.yellow, C.blue].map((c) => (
        <div
          key={c}
          style={{ width: 15, height: 15, borderRadius: 99, backgroundColor: c, border: `2px solid ${C.ink}` }}
        />
      ))}
      <div
        style={{
          flex: 1,
          marginLeft: 12,
          background: C.white,
          border: `2px solid ${C.ink}`,
          borderRadius: 999,
          fontFamily: F.mono,
          fontSize: 16,
          padding: "4px 16px",
          color: "#374151",
        }}
      >
        {url}
      </div>
      <div style={{ fontFamily: F.mono, fontSize: 13, fontWeight: 800, color: "#6B7280" }}>100%</div>
    </div>
    {children}
  </div>
);

/* A page screenshot inside a browser viewport, scrollable by frame. */
export const SiteViewport: React.FC<{
  shotWidth?: number;
  viewportWidth: number;
  viewportHeight: number;
  scrollY?: number;
  shot?: string;
}> = ({ shotWidth = 1440, viewportWidth, viewportHeight, scrollY = 0, shot = "home-full" }) => {
  const scale = viewportWidth / shotWidth;
  return (
    <div style={{ width: viewportWidth, height: viewportHeight, overflow: "hidden", position: "relative" }}>
      <div style={{ transform: `translateY(${scrollY}px)` }}>
        <Img
          src={staticFile(`site/${shot}.png`)}
          style={{ width: shotWidth * scale, display: "block" }}
        />
      </div>
    </div>
  );
};

export const Cursor: React.FC<{ x: number; y: number; click?: number; scale?: number }> = ({
  x,
  y,
  click = 0,
  scale = 1,
}) => (
  <div style={{ position: "absolute", left: x, top: y, zIndex: 9, transform: `scale(${scale})`, transformOrigin: "top left" }}>
    <svg width={40} height={46} viewBox="0 0 24 28">
      <path d="M2 1 L2 23 L8 17 L12 26 L16 24 L12 15 L20 15 Z" fill={C.ink} stroke="#fff" strokeWidth={1.8} />
    </svg>
    {click > 0 && (
      <div
        style={{
          position: "absolute",
          left: scale ? -18 / scale : -18,
          top: -18,
          width: 52,
          height: 52,
          borderRadius: 999,
          border: `4px solid ${C.pink}`,
          opacity: click,
          transform: `scale(${1.05 + (1 - click) * 1.1})`,
        }}
      />
    )}
  </div>
);

/* ---------- phone ---------- */

export const Phone: React.FC<{
  width: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  tilt?: number;
}> = ({ width, children, style, tilt = 0 }) => (
  <div
    style={{
      width,
      aspectRatio: "1170 / 2532",
      border: `${width * 0.024}px solid ${C.ink}`,
      borderRadius: width * 0.1,
      boxShadow: `${width * 0.045}px ${width * 0.045}px 0 ${C.ink}`,
      backgroundColor: C.white,
      overflow: "hidden",
      position: "relative",
      transform: `rotate(${tilt}deg)`,
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: width * 0.026,
        left: "50%",
        transform: "translateX(-50%)",
        width: width * 0.24,
        height: width * 0.024,
        borderRadius: 999,
        background: C.ink,
        zIndex: 6,
      }}
    />
    {children}
  </div>
);

/* A real mobile screenshot sliding inside the phone frame. */
export const PhoneShot: React.FC<{
  name: string;
  width: number;
  offsetY?: number;
  style?: React.CSSProperties;
}> = ({ name, width, offsetY = 0, style }) => (
  <Img
    src={staticFile(`site/${name}.png`)}
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transform: `translateY(${offsetY}px)`,
      ...style,
    }}
  />
);

/* ---------- product card, matching the site's card style ---------- */

export const ProductCard: React.FC<{
  img: string;
  name: string;
  desc: string;
  price: string;
  badge?: string;
  badgeBg?: string;
  tint?: string;
  accent?: string;
  width?: number;
  style?: React.CSSProperties;
  shadow?: number;
  rotate?: number;
}> = ({
  img,
  name,
  desc,
  price,
  badge,
  badgeBg = C.pink,
  tint = C.white,
  accent = C.yellow,
  width = 370,
  style,
  shadow = 10,
  rotate = 0,
}) => {
  const s = width / 370;
  return (
    <div
      style={{
        width,
        backgroundColor: tint,
        border: `${3 * s}px solid ${C.ink}`,
        borderRadius: 24 * s,
        boxShadow: `${shadow}px ${shadow}px 0 ${C.ink}`,
        padding: 16 * s,
        position: "relative",
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      {badge && (
        <div
          style={{
            position: "absolute",
            top: -14 * s,
            right: -10 * s,
            zIndex: 3,
            backgroundColor: badgeBg,
            color: C.white,
            border: `${3 * s}px solid ${C.ink}`,
            borderRadius: 999,
            padding: `${5 * s}px ${12 * s}px`,
            fontFamily: F.mono,
            fontWeight: 800,
            fontSize: 13 * s,
            transform: "rotate(-4deg)",
            boxShadow: `${3 * s}px ${3 * s}px 0 ${C.ink}`,
          }}
        >
          {badge}
        </div>
      )}
      <div
        style={{
          border: `${3 * s}px solid ${C.ink}`,
          borderRadius: 16 * s,
          overflow: "hidden",
          height: width * 0.62,
          position: "relative",
          backgroundColor: "#ddd",
        }}
      >
        <Img src={staticFile(img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div
        style={{
          fontFamily: F.body,
          fontWeight: 700,
          fontSize: 22 * s,
          marginTop: 12 * s,
          lineHeight: 1.1,
        }}
      >
        {name}
      </div>
      <div
        style={{
          marginTop: 8 * s,
          border: `${2 * s}px solid ${C.ink}`,
          borderRadius: 999,
          padding: `${4 * s}px ${10 * s}px`,
          fontFamily: F.mono,
          fontSize: 13 * s,
          color: "#374151",
        }}
      >
        {desc}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 * s, marginTop: 10 * s }}>
        <span
          style={{
            backgroundColor: C.yellow,
            border: `${2 * s}px solid ${C.ink}`,
            borderRadius: 999,
            fontFamily: F.mono,
            fontWeight: 800,
            fontSize: 16 * s,
            padding: `${3 * s}px ${12 * s}px`,
          }}
        >
          {price}
        </span>
      </div>
      <div
        style={{
          marginTop: 12 * s,
          backgroundColor: accent,
          color: accent === C.yellow ? C.ink : C.white,
          borderRadius: 999,
          border: `${3 * s}px solid ${C.ink}`,
          boxShadow: `${4 * s}px ${4 * s}px 0 ${C.ink}`,
          fontFamily: F.mono,
          fontWeight: 800,
          fontSize: 15 * s,
          textAlign: "center",
          padding: `${8 * s}px 0`,
          letterSpacing: "0.04em",
        }}
      >
        MAU INI!!
      </div>
    </div>
  );
};

/* Small marquee of site-styled chips used under titles. */
export const ChipRow: React.FC<{ items: string[]; size?: number; gap?: number; progress?: number[] }> = ({
  items,
  size = 18,
  gap = 10,
  progress,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap, alignItems: "center" }}>
      {items.map((t, i) => {
        const p = progress ? progress[i] ?? 1 : Math.min(1, Math.max(0, (frame - i * 4) / 12));
        return (
          <div
            key={t}
            style={{
              padding: "5px 12px",
              border: "2px solid #111",
              borderRadius: 999,
              background: C.white,
              fontFamily: F.mono,
              fontSize: size,
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
            }}
          >
            {t}
          </div>
        );
      })}
    </div>
  );
};

export { NEO };
