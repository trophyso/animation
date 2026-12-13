import React from "react";
import { AbsoluteFill } from "remotion";
import { SKY_BACKGROUND } from "../og/constants";
import { H, KIT_SKY, W } from "./kit";

/**
 * The website's overlay grain, as inline SVG so it is drawn before the frame
 * is captured (the same recipe as OneAgentPerUser's Backdrop on a sky).
 */
const Grain: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, opacity: 0.8, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <filter id="kit-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width={W} height={H} filter="url(#kit-grain)" />
  </svg>
);

/** The afternoon sky, full bleed, with grain; content sits above the grain */
export const SkyGround: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ ...SKY_BACKGROUND[KIT_SKY], ...style }}>
    <Grain />
    {children}
  </AbsoluteFill>
);

/** The bare sky as a still, for the editor's background plate */
export const SkyPlate: React.FC = () => <SkyGround />;
