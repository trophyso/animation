import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { SAFE, secondsSchema, W } from "./kit";
import { enterStyle, exitStyle } from "./motion";
import { SkyGround } from "./SkyGround";

/**
 * Where an overlay sits. "panel": transparent, centred in the right-hand
 * panel beside the speaker's framed head (the split layout), for an alpha
 * render. "full": on the sky, centred in the frame, as a cutaway.
 */
export const stageSchema = z.enum(["panel", "full"]);
export type StageName = z.infer<typeof stageSchema>;

/** The split layout's right-hand panel (the head window takes x 120 to 975) */
export const PANEL = { left: 1040, right: W - SAFE.x, cx: (1040 + W - SAFE.x) / 2, width: W - SAFE.x - 1040 } as const;

/** Every overlay takes these: its length, its stage and its cue times (seconds from its start) */
export const overlayBase = {
  seconds: secondsSchema,
  stage: stageSchema,
  cues: z.array(z.number()),
};

/** The overlay's content, entered and cleared with the kit's motion, on its stage */
export const Stage: React.FC<{ stage: StageName; seconds: number; width: number; children: React.ReactNode }> = ({ stage, seconds, width, children }) => {
  const frame = useCurrentFrame();
  const cx = stage === "panel" ? PANEL.cx : W / 2;
  const body = (
    <div
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: cx - width / 2,
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        ...enterStyle(frame),
        ...exitStyle(frame, seconds),
      }}
    >
      {children}
    </div>
  );
  return stage === "full" ? <SkyGround>{body}</SkyGround> : <AbsoluteFill>{body}</AbsoluteFill>;
};

/** A cue's frame (seconds from the overlay's start), or a fallback when the cue is missing */
export const cueFrame = (cues: readonly number[], i: number, fallback: number): number => Math.round((cues[i] ?? fallback) * 60);
