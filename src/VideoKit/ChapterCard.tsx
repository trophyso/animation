import React from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { displayFont, monoFont, sansFont } from "../daylight/fonts";
import { fadeUp, prog } from "../daylight/motion";
import { alpha, EASE } from "../daylight/tokens";
import { KitWords, words } from "./Copy";
import { accent, f, secondsSchema, theme } from "./kit";
import { exitStyle } from "./motion";
import { SkyGround } from "./SkyGround";

export const chapterCardSchema = z.object({
  /** This chapter's number, from 1 */
  index: z.number().int().min(1),
  /** How many chapters the video has */
  total: z.number().int().min(1),
  /** The chapter's title; ==marked== words take the accent */
  title: z.string(),
  /** An optional line under the title */
  subtitle: z.string(),
  seconds: secondsSchema,
});
export type ChapterCardProps = z.infer<typeof chapterCardSchema>;

const SEG = { w: 64, h: 6, gap: 10 };

/** The video's progress: one segment per chapter, this one filling in the accent */
const Progress: React.FC<{ index: number; total: number; fill: number }> = ({ index, total, fill }) => (
  <div style={{ display: "flex", gap: SEG.gap }}>
    {Array.from({ length: total }, (_, i) => {
      const n = i + 1;
      const amount = n < index ? 1 : n === index ? fill : 0;
      return (
        <div key={n} style={{ position: "relative", width: SEG.w, height: SEG.h, borderRadius: SEG.h, background: alpha(theme.skyInk, 0.14), overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(amount * 100).toFixed(2)}%`, borderRadius: SEG.h, background: n === index ? accent : alpha(accent, 0.55) }} />
        </div>
      );
    })}
  </div>
);

/**
 * A full-frame chapter break on the sky: "1 / 5" in mono, the progress
 * segments (this chapter's fills), and the chapter's title written in word by
 * word. Clears softly at the end.
 */
export const ChapterCard: React.FC<ChapterCardProps> = ({ index, total, title, subtitle, seconds }) => {
  const frame = useCurrentFrame();
  const fill = prog(frame, f(0.25), f(0.8), EASE.MOVE);
  const after = f(0.3 + words(title) * 0.09 + 0.1);

  return (
    <SkyGround>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          ...exitStyle(frame, seconds),
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, marginBottom: 44, ...fadeUp(frame, 0, f(0.5), 10) }}>
          <div style={{ fontFamily: monoFont, fontWeight: 500, fontSize: 30, letterSpacing: "0.06em", color: theme.skyInkMuted, fontVariantNumeric: "tabular-nums" }}>
            <span style={{ color: accent }}>{String(index).padStart(2, "0")}</span>
            <span> / {String(total).padStart(2, "0")}</span>
          </div>
          <Progress index={index} total={total} fill={fill} />
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontWeight: 400,
            fontSize: 124,
            lineHeight: 1.04,
            letterSpacing: "-0.045em",
            color: theme.skyInk,
            textAlign: "center",
            maxWidth: 1500,
            textWrap: "balance",
          }}
        >
          <KitWords text={title} start={f(0.3)} accent={accent} />
        </div>
        {subtitle ? (
          <div style={{ marginTop: 30, fontFamily: sansFont, fontWeight: 400, fontSize: 40, lineHeight: 1.3, color: theme.skyInkMuted, textAlign: "center", maxWidth: 1200, ...fadeUp(frame, after, f(0.5), 12) }}>
            {subtitle}
          </div>
        ) : null}
      </div>
    </SkyGround>
  );
};
