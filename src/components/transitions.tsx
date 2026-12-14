import React from "react";
import { AbsoluteFill } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";

/**
 * Custom neo-brutalist presentations. Neo-brutalism wants hard, snappy moves:
 * things slam in, get wiped over, or glitch across the cut.
 */

type Mode = "slam" | "wipe" | "glitch" | "push" | "zoom";

const Presentation: React.FC<
  TransitionPresentationComponentProps<{ mode: Mode }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const p = presentationProgress;
  const entering = presentationDirection === "entering";
  const mode = passedProps.mode;
  let style: React.CSSProperties = {};

  if (mode === "slam") {
    style = entering
      ? {
          transform: `scale(${1.45 - p * 0.45}) rotate(${(1 - p) * -2.4}deg)`,
          opacity: p < 0.05 ? 0 : 1,
        }
      : {
          transform: `scale(${1 - p * 0.14}) translateY(${p * -60}px)`,
          opacity: 1 - p * 0.85,
        };
  } else if (mode === "wipe") {
    const r = p * 150;
    style = entering
      ? { clipPath: `circle(${r}% at 50% 54%)` }
      : { transform: `scale(${1 + p * 0.08})`, opacity: 1 - p * 0.35 };
  } else if (mode === "glitch") {
    const jitter = Math.sin(p * 62) * (1 - p) * 34;
    style = entering
      ? {
          clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
          transform: `translateX(${jitter}px)`,
        }
      : {
          clipPath: `inset(0 0 ${p * 100}% 0)`,
          transform: `translateX(${-jitter * 0.6}px)`,
          opacity: 1 - p * 0.35,
        };
  } else if (mode === "push") {
    style = entering
      ? {
          transform: `translateY(${(1 - p) * 104}%) skewY(${(1 - p) * 2}deg)`,
        }
      : {
          transform: `translateY(${p * -18}%) scale(${1 - p * 0.06})`,
          opacity: 1 - p * 0.6,
        };
  } else {
    style = entering
      ? { transform: `scale(${2.1 - p * 1.1})`, opacity: p < 0.08 ? 0 : 1 }
      : { transform: `scale(${1 - p * 0.3})`, opacity: 1 - p * 0.9 };
  }

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{ justifyContent: "center", alignItems: "center", ...style }}
    >
      {children}
    </AbsoluteFill>
  );
};

const make = (mode: Mode) => (): TransitionPresentation<{ mode: Mode }> => ({
  component: Presentation,
  props: { mode },
});

export const slam = make("slam");
export const wipe = make("wipe");
export const glitch = make("glitch");
export const push = make("push");
export const zoom = make("zoom");
