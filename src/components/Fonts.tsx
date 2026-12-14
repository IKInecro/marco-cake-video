import React, { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

const FACES: { family: string; file: string; weight: string }[] = [
  { family: "Oswald", file: "Oswald-400.woff2", weight: "400" },
  { family: "Oswald", file: "Oswald-700.woff2", weight: "700" },
  { family: "Space Grotesk", file: "SpaceGrotesk-400.woff2", weight: "400" },
  { family: "Space Grotesk", file: "SpaceGrotesk-700.woff2", weight: "700" },
  { family: "JetBrains Mono", file: "JetBrainsMono-400.woff2", weight: "400" },
  { family: "JetBrains Mono", file: "JetBrainsMono-800.woff2", weight: "800" },
];

export const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading local fonts"));
  useEffect(() => {
    Promise.all(
      FACES.map(async (f) => {
        const face = new FontFace(
          f.family,
          `url(${staticFile(`fonts/${f.file}`)}) format('woff2')`,
          { weight: f.weight, style: "normal", display: "block" },
        );
        document.fonts.add(face);
        await face.load();
      }),
    )
      .then(() => continueRender(handle))
      .catch((err) => cancelRender(err));
  }, [handle]);
  return null;
};
