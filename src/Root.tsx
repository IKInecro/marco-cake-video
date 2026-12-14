import React from "react";
import { Composition } from "remotion";
import { DUR, FPS, H, W } from "./theme";
import { V1Product } from "./scenes/V1Product";
import { V2Web } from "./scenes/V2Web";
import { V3Story } from "./scenes/V3Story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="V1Product"
        component={V1Product}
        durationInFrames={DUR}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="V2Web"
        component={V2Web}
        durationInFrames={DUR}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="V3Story"
        component={V3Story}
        durationInFrames={DUR}
        fps={FPS}
        width={W}
        height={H}
      />
    </>
  );
};
