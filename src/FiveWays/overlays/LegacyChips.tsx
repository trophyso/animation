import React from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { sansFont } from "../../daylight/fonts";
import { Ph, type IconName } from "../../daylight/icons";
import { lerp, prog } from "../../daylight/motion";
import { alpha, EASE } from "../../daylight/tokens";
import { f, theme } from "../../VideoKit/kit";
import { cueFrame, overlayBase, Stage } from "../../VideoKit/Stage";

export const legacyChipsSchema = z.object({
  ...overlayBase,
  chips: z.array(z.object({ label: z.string(), icon: z.string() })),
});
export type LegacyChipsProps = z.infer<typeof legacyChipsSchema>;

const EASE_IN = [0.5, 0, 0.9, 0.4] as const;

/**
 * The old toolkit, named one by one: glass chips land as each is said
 * (cues[i]), then on the last cue they go grey, are struck through and fall
 * away. Rows of two, two and one.
 */
export const LegacyChips: React.FC<LegacyChipsProps> = ({ seconds, stage, cues, chips }) => {
  const frame = useCurrentFrame();
  const out = cueFrame(cues, chips.length, seconds - 1.2);
  const rows = [chips.slice(0, 2), chips.slice(2, 4), chips.slice(4)];
  let k = -1;
  return (
    <Stage stage={stage} seconds={seconds} width={stage === "panel" ? 760 : 1400}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        {rows.map((row, r) => (
          <div key={r} style={{ display: "flex", gap: 22 }}>
            {row.map((chip) => {
              k += 1;
              const i = k;
              const enter = prog(frame, cueFrame(cues, i, 0.4 + i * 0.5) - f(0.05), f(0.45), EASE.OUT);
              const grey = prog(frame, out, f(0.3), EASE.SOFT);
              const strike = prog(frame, out + f(0.12 + i * 0.05), f(0.3), EASE.OUT);
              const fall = prog(frame, out + f(0.55 + i * 0.07), f(0.6), EASE_IN);
              const tilt = (i % 2 === 0 ? -1 : 1) * (6 + i * 1.5);
              return (
                <div
                  key={chip.label}
                  style={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 14,
                    height: 76,
                    padding: "0 30px 0 24px",
                    borderRadius: 9999,
                    background: theme.glassStrong,
                    border: `1px solid ${theme.glassEdge}`,
                    boxShadow: theme.shadowGlass,
                    boxSizing: "border-box",
                    fontFamily: sansFont,
                    fontWeight: 500,
                    fontSize: 34,
                    color: grey > 0 ? alpha(theme.ink, lerp(grey, 1, 0.45)) : theme.ink,
                    whiteSpace: "nowrap",
                    opacity: enter * (1 - fall),
                    transform: `translateY(${((1 - enter) * 18 + fall * 220).toFixed(2)}px) rotate(${(fall * tilt).toFixed(2)}deg)`,
                  }}
                >
                  <Ph name={chip.icon as IconName} size={30} color={grey > 0 ? alpha(theme.ink, lerp(grey, 1, 0.45)) : theme.ink} />
                  {chip.label}
                  <span
                    style={{
                      position: "absolute",
                      left: 18,
                      right: 18,
                      top: "50%",
                      height: 4,
                      marginTop: -2,
                      borderRadius: 2,
                      background: theme.negative,
                      transformOrigin: "left center",
                      transform: `scaleX(${strike.toFixed(4)})`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Stage>
  );
};
