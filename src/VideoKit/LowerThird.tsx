import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { GlassCard } from "../daylight/Glass";
import { displayFont, monoFont, sansFont } from "../daylight/fonts";
import { blurIn } from "../daylight/motion";
import { Sun } from "../daylight/Text";
import { RADIUS } from "../daylight/tokens";
import { accent, f, SAFE, secondsSchema, theme } from "./kit";
import { enterStyle, exitStyle } from "./motion";

export const lowerThirdSchema = z.object({
  name: z.string(),
  /** Their role, under the name in mono */
  role: z.string(),
  /** Which side of the frame it sits on (the side the speaker is not facing) */
  side: z.enum(["left", "right"]),
  seconds: secondsSchema,
});
export type LowerThirdProps = z.infer<typeof lowerThirdSchema>;

/**
 * A speaker's name card over footage, on a transparent background (render as
 * ProRes 4444 or VP9 with alpha). A strong glass card with the sun dot: the
 * card rises in, the name and role follow, it clears softly at the end.
 */
export const LowerThird: React.FC<LowerThirdProps> = ({ name, role, side, seconds }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", bottom: SAFE.y + 24, [side]: SAFE.x, ...enterStyle(frame), ...exitStyle(frame, seconds) }}>
        <GlassCard theme={theme} radius={RADIUS.panel} padding="24px 36px 26px 30px" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, ...blurIn(frame, f(0.12), f(0.4), 8) }}>
            <Sun size={14} glow={theme.glow} />
            <span style={{ fontFamily: displayFont, fontWeight: 400, fontSize: 48, lineHeight: 1.05, letterSpacing: "-0.03em", color: theme.ink, whiteSpace: "nowrap" }}>{name}</span>
          </div>
          <div style={{ paddingLeft: 30, fontFamily: monoFont, fontWeight: 400, fontSize: 24, lineHeight: 1.3, color: theme.inkMuted, whiteSpace: "nowrap", ...blurIn(frame, f(0.24), f(0.4), 8) }}>
            {role}
          </div>
        </GlassCard>
      </div>
    </AbsoluteFill>
  );
};

export const chapterChipSchema = z.object({
  index: z.number().int().min(1),
  title: z.string(),
  side: z.enum(["left", "right"]),
  seconds: secondsSchema,
});
export type ChapterChipProps = z.infer<typeof chapterChipSchema>;

/**
 * The chapter, small, in a top corner over footage while it plays (transparent
 * background): the number in the accent and the chapter's title on a glass pill.
 */
export const ChapterChip: React.FC<ChapterChipProps> = ({ index, title, side, seconds }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE.y - 24,
          [side]: SAFE.x - 24,
          display: "flex",
          alignItems: "center",
          gap: 14,
          height: 64,
          padding: "0 28px 0 10px",
          borderRadius: RADIUS.pill,
          background: theme.glassStrong,
          border: `1px solid ${theme.glassEdge}`,
          boxShadow: theme.shadowGlass,
          boxSizing: "border-box",
          ...enterStyle(frame, 0, 10),
          ...exitStyle(frame, seconds, 0),
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 44,
            height: 44,
            borderRadius: RADIUS.pill,
            background: accent,
            color: theme.onPrimary,
            fontFamily: monoFont,
            fontWeight: 500,
            fontSize: 22,
          }}
        >
          {index}
        </span>
        <span style={{ fontFamily: sansFont, fontWeight: 500, fontSize: 28, color: theme.ink, whiteSpace: "nowrap" }}>{title.replace(/==/g, "")}</span>
      </div>
    </AbsoluteFill>
  );
};
