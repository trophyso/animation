import React from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { displayFont, sansFont } from "../daylight/fonts";
import { Logo } from "../daylight/Logo";
import { fadeUp, lerp, prog, revealLeftToRight } from "../daylight/motion";
import { EASE } from "../daylight/tokens";
import { Cursor } from "../OneAgentPerUser/components/Cursor";
import { BUTTON as BUTTON_COLOURS } from "../OneAgentPerUser/ground";
import { KitWords } from "./Copy";
import { accent, f, secondsSchema, theme } from "./kit";
import { SkyGround } from "./SkyGround";

export const endCardSchema = z.object({
  /** An optional line above the logo; ==marked== words take the accent */
  line: z.string(),
  cta: z.string(),
  domain: z.string(),
  /** The pointer comes in and presses the button */
  click: z.boolean(),
  seconds: secondsSchema,
});
export type EndCardProps = z.infer<typeof endCardSchema>;

/** Logo, button and domain stacked about the centre (as the product videos' close) */
const LOGO_W = 470;
const LOGO_H = (LOGO_W * 155) / 596;
const MARK_ORIGIN = `${((60 / 596) * 100).toFixed(2)}% ${((77 / 155) * 100).toFixed(2)}%`;
const BUTTON = { w: 398, h: 102 };
const CURSOR_FROM = { x: 1560, y: 980 };

/**
 * The close on the sky: the logo (mark pops, wordmark wipes in), the call to
 * action and the domain, with an optional line above. The pointer can press
 * the button. Holds to the end, with no exit, so the video ends on it.
 */
export const EndCard: React.FC<EndCardProps> = ({ line, cta, domain, click }) => {
  const frame = useCurrentFrame();
  const shift = line ? 70 : 0;
  const logoTop = 300 + shift;
  const buttonCy = 606 + shift;
  const domainY = 712 + shift;

  const markIn = prog(frame, f(0.1), f(0.3), EASE.OUT);
  const wordIn = prog(frame, f(0.3), f(0.35), EASE.MOVE);
  const buttonIn = prog(frame, f(0.55), f(0.25), EASE.OUT);
  const cursorP = prog(frame, f(0.9), f(0.8), EASE.MOVE);
  const press = prog(frame, f(1.85), f(0.08), EASE.OUT) * (1 - prog(frame, f(2.0), f(0.15), EASE.OUT));
  const cursorTo = { x: 960 + 148, y: buttonCy - 8 };
  const cursor = { x: lerp(cursorP, CURSOR_FROM.x, cursorTo.x), y: lerp(cursorP, CURSOR_FROM.y, cursorTo.y) };
  const speed = prog(frame + 1, f(0.9), f(0.8), EASE.MOVE) - cursorP;
  const cursorBlur = Math.min(6, speed * 220);
  const hidden: React.CSSProperties = { opacity: 0 };

  return (
    <SkyGround>
      {line ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: logoTop - 190,
            textAlign: "center",
            fontFamily: displayFont,
            fontWeight: 400,
            fontSize: 72,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            color: theme.skyInk,
          }}
        >
          <KitWords text={line} start={0} accent={accent} />
        </div>
      ) : null}

      <div style={{ position: "absolute", left: 960 - LOGO_W / 2, top: logoTop, width: LOGO_W, height: LOGO_H }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: MARK_ORIGIN, transform: `scale(${lerp(markIn, 0.3, 1).toFixed(4)})`, opacity: markIn }}>
          <Logo width={LOGO_W} color={theme.skyInk} word={hidden} />
        </div>
        <div style={{ position: "absolute", inset: 0, ...revealLeftToRight(wordIn) }}>
          <Logo width={LOGO_W} color={theme.skyInk} lower={hidden} upper={hidden} />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 960 - BUTTON.w / 2,
          top: buttonCy - BUTTON.h / 2,
          width: BUTTON.w,
          height: BUTTON.h,
          borderRadius: 9999,
          background: BUTTON_COLOURS.background,
          boxShadow: "0 16px 32px -12px rgba(10,20,30,0.45)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: displayFont,
          fontWeight: 400,
          fontSize: 46,
          letterSpacing: "-0.02em",
          color: BUTTON_COLOURS.ink,
          opacity: buttonIn,
          transform: `scale(${(lerp(buttonIn, 0.9, 1) * lerp(press, 1, 0.95)).toFixed(4)})`,
        }}
      >
        {cta}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: domainY,
          textAlign: "center",
          fontFamily: sansFont,
          fontWeight: 500,
          fontSize: 40,
          letterSpacing: "-0.005em",
          color: theme.skyInkMuted,
          ...fadeUp(frame, f(0.65), f(0.45), 10),
        }}
      >
        {domain}
      </div>

      {click && cursorP > 0 ? (
        <Cursor x={cursor.x} y={cursor.y} style={{ filter: `drop-shadow(0 4px 6px rgba(0,0,0,0.3))${cursorBlur > 0.2 ? ` blur(${cursorBlur.toFixed(2)}px)` : ""}` }} />
      ) : null}
    </SkyGround>
  );
};
