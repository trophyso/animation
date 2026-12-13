import React from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { displayFont, sansFont } from "../daylight/fonts";
import { Logo } from "../daylight/Logo";
import { fadeUp } from "../daylight/motion";
import { KitWords, words } from "./Copy";
import { accent, f, secondsSchema, theme } from "./kit";
import { exitStyle } from "./motion";
import { SkyGround } from "./SkyGround";

export const titleCardSchema = z.object({
  /** The title; ==marked== words take the accent */
  title: z.string(),
  /** An optional line under the title */
  subtitle: z.string(),
  /** Show the Trophy logo under the copy */
  logo: z.boolean(),
  seconds: secondsSchema,
});
export type TitleCardProps = z.infer<typeof titleCardSchema>;

const TITLE_SIZE = 136;

/**
 * A full-frame title on the sky: the title writes in word by word, an
 * optional subtitle and the logo follow, and everything clears softly at the
 * end. For the video's opening title.
 */
export const TitleCard: React.FC<TitleCardProps> = ({ title, subtitle, logo, seconds }) => {
  const frame = useCurrentFrame();
  const titleWords = words(title);
  const after = f(0.15 + titleWords * 0.09 + 0.1);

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
          gap: 36,
          ...exitStyle(frame, seconds),
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontWeight: 400,
            fontSize: TITLE_SIZE,
            lineHeight: 1.02,
            letterSpacing: "-0.045em",
            color: theme.skyInk,
            textAlign: "center",
            maxWidth: 1500,
            textWrap: "balance",
          }}
        >
          <KitWords text={title} start={f(0.15)} accent={accent} />
        </div>
        {subtitle ? (
          <div style={{ fontFamily: sansFont, fontWeight: 400, fontSize: 40, lineHeight: 1.3, color: theme.skyInkMuted, textAlign: "center", ...fadeUp(frame, after, f(0.5), 12) }}>
            {subtitle}
          </div>
        ) : null}
      </div>
      {logo ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 110, display: "flex", justifyContent: "center", ...fadeUp(frame, after + f(0.1), f(0.5), 10), ...exitStyle(frame, seconds) }}>
          <Logo width={190} color={theme.skyInk} />
        </div>
      ) : null}
    </SkyGround>
  );
};
