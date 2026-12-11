import React from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { displayFont, monoFont, sansFont } from "../../daylight/fonts";
import { GlassCard } from "../../daylight/Glass";
import { Ph, type IconName } from "../../daylight/icons";
import { countUp, fadeUp, lerp, prog } from "../../daylight/motion";
import { Sun } from "../../daylight/Text";
import { alpha, EASE, RADIUS } from "../../daylight/tokens";
import { accent, accentMuted, f, theme } from "../../VideoKit/kit";
import { cueFrame, overlayBase, Stage } from "../../VideoKit/Stage";
import { CardHead, Field, Row, S, Toggle } from "./parts";

const CARD_W = 700;
const EASE_IN = [0.5, 0, 0.9, 0.4] as const;

/* -------------------------------------------------------------------------- */
/* Objectives: what the agents work toward                                    */
/* -------------------------------------------------------------------------- */

export const objectivesSchema = z.object({
  ...overlayBase,
  rows: z.array(z.object({ name: z.string(), detail: z.string(), icon: z.string() })),
  footer: z.string(),
});
export type ObjectivesProps = z.infer<typeof objectivesSchema>;

/** The objectives form: each row lands and switches on at its cue; the footer follows at the last cue */
export const Objectives: React.FC<ObjectivesProps> = ({ seconds, stage, cues, rows, footer }) => {
  const frame = useCurrentFrame();
  return (
    <Stage stage={stage} seconds={seconds} width={CARD_W}>
      <GlassCard theme={theme} radius={RADIUS.widget * S * 0.8} padding={16 * S} style={{ width: CARD_W, display: "flex", flexDirection: "column", gap: 8 * S }}>
        <CardHead label="Objectives" note="set by you" style={{ marginBottom: 4 * S }} />
        {rows.map((row, i) => {
          const at = cueFrame(cues, i, 0.3 + i * 0.6);
          const p = prog(frame, at, f(0.45), EASE.OUT);
          const on = prog(frame, at + f(0.25), f(0.25), EASE.MOVE);
          return (
            <div key={row.name} style={{ opacity: p, translate: `0px ${((1 - p) * 12).toFixed(2)}px` }}>
              <Row icon={row.icon as IconName} name={row.name} detail={row.detail} right={<Toggle on={on} accent={accent} />} />
            </div>
          );
        })}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8 * S,
            marginTop: 4 * S,
            fontFamily: sansFont,
            fontSize: 13 * S,
            color: theme.inkMuted,
            ...fadeUp(frame, cueFrame(cues, rows.length, seconds - 2), f(0.45), 8),
          }}
        >
          <Sun size={7 * S} glow={theme.glow} />
          {footer}
        </div>
      </GlassCard>
    </Stage>
  );
};

/* -------------------------------------------------------------------------- */
/* Template stack: the old way's pile of hand-written versions                */
/* -------------------------------------------------------------------------- */

export const templateStackSchema = z.object({
  ...overlayBase,
  title: z.string(),
  /** Row labels (one per template) */
  templates: z.array(z.string()),
  /** Column labels; one column means no variants */
  variants: z.array(z.string()),
  /** The count's unit, after the figure */
  unit: z.string(),
  /** The line that replaces the pile at the last cue; ==marks== in the accent */
  answer: z.string(),
});
export type TemplateStackProps = z.infer<typeof templateStackSchema>;

/**
 * The old way's pile, in greyscale: template tiles multiply in a grid (rows
 * from cues[0], variant columns from cues[1] when there are several), a count
 * climbs, and at the last cue the pile falls away for the answer line.
 */
export const TemplateStack: React.FC<TemplateStackProps> = ({ seconds, stage, cues, title, templates, variants, unit, answer }) => {
  const frame = useCurrentFrame();
  const cols = variants.length;
  const rowsAt = cueFrame(cues, 0, 0.3);
  const colsAt = cols > 1 ? cueFrame(cues, 1, 2) : rowsAt;
  const answerAt = cueFrame(cues, cols > 1 ? 2 : 1, seconds - 2.5);
  const tileW = cols > 1 ? 150 : 290;
  const gap = 12;
  const shown = (r: number, c: number) => {
    const at = c === 0 ? rowsAt + f(r * 0.18) : colsAt + f((c - 1) * 0.22 + r * 0.06);
    return prog(frame, at, f(0.35), EASE.OUT);
  };
  const counted = templates.reduce((n, _, r) => n + variants.reduce((m, __, c) => m + (shown(r, c) > 0.5 ? 1 : 0), 0), 0);
  const fall = prog(frame, answerAt, f(0.6), EASE_IN);
  const answerIn = prog(frame, answerAt + f(0.35), f(0.5), EASE.OUT);
  const ink = alpha(theme.ink, 0.62);

  return (
    <Stage stage={stage} seconds={seconds} width={760}>
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <div style={{ opacity: 1 - fall, display: "flex", alignItems: "baseline", gap: 14, fontFamily: monoFont, fontSize: 24, color: theme.skyInkMuted }}>
          <span>{title}</span>
          <span style={{ fontFamily: displayFont, fontSize: 56, letterSpacing: "-0.03em", color: theme.skyInk, minWidth: "2ch", textAlign: "right" }}>{counted}</span>
          <span>{unit}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols > 1 ? cols : 2}, ${tileW}px)`, gap }}>
          {templates.map((t, r) =>
            variants.map((v, c) => {
              const p = shown(r, c);
              const k = r * cols + c;
              const tilt = ((k * 37) % 9) - 4;
              const drop = prog(frame, answerAt + f((k % 7) * 0.035), f(0.55), EASE_IN);
              return (
                <div
                  key={`${r}-${c}`}
                  style={{
                    boxSizing: "border-box",
                    width: tileW,
                    padding: "14px 16px",
                    borderRadius: 14,
                    background: "rgba(246,245,241,0.9)",
                    border: `1px solid ${theme.border}`,
                    boxShadow: "0 10px 24px -16px rgba(22,22,29,0.4)",
                    filter: "grayscale(1)",
                    opacity: p * (1 - drop),
                    transform: `translateY(${((1 - p) * 10 + drop * 260).toFixed(2)}px) rotate(${(drop * tilt * 2).toFixed(2)}deg) scale(${lerp(p, 0.94, 1).toFixed(3)})`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: sansFont, fontWeight: 500, fontSize: 20, color: ink, whiteSpace: "nowrap", overflow: "hidden" }}>
                    <Ph name="EnvelopeSimple" size={18} color={ink} />
                    {cols > 1 ? v : t}
                  </div>
                  <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ display: "block", height: 6, borderRadius: 3, background: alpha(theme.ink, 0.12), width: "92%" }} />
                    <span style={{ display: "block", height: 6, borderRadius: 3, background: alpha(theme.ink, 0.12), width: "70%" }} />
                    {cols > 1 ? null : <span style={{ display: "block", height: 6, borderRadius: 3, background: alpha(theme.ink, 0.12), width: "80%" }} />}
                  </div>
                  {cols > 1 ? (
                    <div style={{ marginTop: 8, fontFamily: monoFont, fontSize: 14, color: theme.inkSubtle, whiteSpace: "nowrap", overflow: "hidden" }}>{t}</div>
                  ) : null}
                </div>
              );
            }),
          )}
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: displayFont,
            fontSize: 64,
            lineHeight: 1.06,
            letterSpacing: "-0.04em",
            color: theme.skyInk,
            opacity: answerIn,
            translate: `0px ${((1 - answerIn) * 14).toFixed(2)}px`,
            pointerEvents: "none",
          }}
        >
          <span style={{ textWrap: "balance", maxWidth: 700 }}>
            {answer.split(/(==[^=]+==)/g).map((part, i) =>
              part.startsWith("==") ? (
                <span key={i} style={{ color: accent }}>
                  {part.slice(2, -2)}
                </span>
              ) : (
                <React.Fragment key={i}>{part}</React.Fragment>
              ),
            )}
          </span>
        </div>
      </div>
    </Stage>
  );
};

/* -------------------------------------------------------------------------- */
/* User counter: one founder, then ten users, a hundred, three million        */
/* -------------------------------------------------------------------------- */

export const userCounterSchema = z.object({
  ...overlayBase,
  steps: z.array(z.object({ count: z.number(), label: z.string(), tone: z.enum(["positive", "caution", "negative"]) })),
});
export type UserCounterProps = z.infer<typeof userCounterSchema>;

/**
 * The founder test as a count: each step lands at its cue, the figure
 * jumps (the last step counts up), a field of dots fills, and a short verdict
 * names how it feels.
 */
export const UserCounter: React.FC<UserCounterProps> = ({ seconds, stage, cues, steps }) => {
  const frame = useCurrentFrame();
  let idx = 0;
  steps.forEach((_, i) => {
    if (frame >= cueFrame(cues, i, 0.3 + i * 1.6)) idx = i;
  });
  const step = steps[idx];
  const at = cueFrame(cues, idx, 0.3 + idx * 1.6);
  const isLast = idx === steps.length - 1 && steps.length > 1;
  const prev = idx > 0 ? steps[idx - 1].count : 0;
  const value = isLast ? countUp(frame, at, f(1.1), step.count - prev, 0, EASE.OUT) : step.count.toLocaleString("en-GB");
  const shownValue = isLast ? (Number(value.replace(/,/g, "")) + prev).toLocaleString("en-GB") : value;
  const toneColor = step.tone === "positive" ? theme.positive : step.tone === "caution" ? theme.caution : theme.negative;
  const verdictIn = prog(frame, at + f(0.25), f(0.4), EASE.OUT);

  // Dots: 1, 10, 100 as a grid; the last step fills the field densely
  const COLS = 20;
  const DOT = 18;
  const GAP = 10;
  const dotsShown = idx === 0 ? steps[0].count : Math.min(100, step.count);
  const dense = isLast ? prog(frame, at, f(1.0), EASE.OUT) : 0;
  const gridW = COLS * DOT + (COLS - 1) * GAP;

  return (
    <Stage stage={stage} seconds={seconds} width={760}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <span style={{ fontFamily: displayFont, fontSize: 132, lineHeight: 1, letterSpacing: "-0.05em", color: theme.skyInk, fontVariantNumeric: "tabular-nums" }}>
            {shownValue}
          </span>
          <span style={{ fontFamily: monoFont, fontSize: 30, color: theme.skyInkMuted }}>{step.count === 1 ? "user" : "users"}</span>
        </div>
        <div style={{ position: "relative", width: gridW, height: 5 * DOT + 4 * GAP }}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${COLS}, ${DOT}px)`, gap: GAP, opacity: 1 - dense }}>
            {Array.from({ length: 100 }, (_, i) => {
              const visible = i < dotsShown;
              const born = visible && i >= (idx > 0 ? Math.min(100, steps[idx - 1].count) : 0);
              const p = born ? prog(frame, at + f((i % 40) * 0.008), f(0.3), EASE.OUT) : visible ? 1 : 0;
              return <span key={i} style={{ width: DOT, height: DOT, borderRadius: DOT, background: alpha(theme.skyInk, 0.7), opacity: p, transform: `scale(${lerp(p, 0.4, 1).toFixed(3)})` }} />;
            })}
          </div>
          {dense > 0 ? (
            <svg width={gridW} height={5 * DOT + 4 * GAP} style={{ position: "absolute", inset: 0, opacity: dense }}>
              <defs>
                <pattern id="many" width="7" height="7" patternUnits="userSpaceOnUse">
                  <circle cx="3.5" cy="3.5" r="2" fill={alpha(theme.skyInk, 0.55)} />
                </pattern>
              </defs>
              <rect width="100%" height="100%" rx="10" fill="url(#many)" />
            </svg>
          ) : null}
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            height: 56,
            padding: "0 24px",
            borderRadius: 9999,
            background: theme.glassStrong,
            border: `1px solid ${theme.glassEdge}`,
            boxShadow: theme.shadowGlass,
            fontFamily: sansFont,
            fontWeight: 500,
            fontSize: 28,
            color: theme.ink,
            opacity: verdictIn,
            translate: `0px ${((1 - verdictIn) * 8).toFixed(2)}px`,
          }}
        >
          <span style={{ width: 14, height: 14, borderRadius: 14, background: toneColor }} />
          {step.label}
        </div>
      </div>
    </Stage>
  );
};

/* -------------------------------------------------------------------------- */
/* Guardrails: the journey builder's controls, kept                           */
/* -------------------------------------------------------------------------- */

export const guardrailsSchema = z.object({
  ...overlayBase,
  rows: z.array(z.object({ name: z.string(), value: z.string(), unit: z.string(), icon: z.string() })),
  held: z.object({ who: z.string(), at: z.string(), verdict: z.string() }),
});
export type GuardrailsProps = z.infer<typeof guardrailsSchema>;

/** The guardrails form; at cues[0] a 3am send is caught and held to the morning */
export const Guardrails: React.FC<GuardrailsProps> = ({ seconds, stage, cues, rows, held }) => {
  const frame = useCurrentFrame();
  const heldAt = cueFrame(cues, 0, 1.5);
  const heldIn = prog(frame, heldAt, f(0.45), EASE.OUT);
  const strike = prog(frame, heldAt + f(0.5), f(0.3), EASE.OUT);
  const verdictIn = prog(frame, heldAt + f(0.75), f(0.4), EASE.OUT);
  return (
    <Stage stage={stage} seconds={seconds} width={CARD_W}>
      <GlassCard theme={theme} radius={RADIUS.widget * S * 0.8} padding={16 * S} style={{ width: CARD_W, display: "flex", flexDirection: "column", gap: 8 * S }}>
        <CardHead label="Guardrails" note="set by you" style={{ marginBottom: 4 * S }} />
        {rows.map((row, i) => (
          <div key={row.name} style={fadeUp(frame, f(0.15 + i * 0.12), f(0.4), 8)}>
            <Row icon={row.icon as IconName} name={row.name} right={<Field value={row.value} unit={row.unit} />} />
          </div>
        ))}
        <div
          style={{
            marginTop: 6 * S,
            padding: `${10 * S}px ${12 * S}px`,
            borderRadius: 12 * S,
            background: accentMuted,
            border: `1px solid ${alpha(accent, 0.18)}`,
            display: "flex",
            flexDirection: "column",
            gap: 4 * S,
            opacity: heldIn,
            translate: `0px ${((1 - heldIn) * 10).toFixed(2)}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 * S, fontFamily: monoFont, fontSize: 12 * S, color: theme.inkMuted }}>
            <span>{held.who}</span>
            <span style={{ position: "relative", color: theme.ink }}>
              {held.at}
              <span style={{ position: "absolute", left: -2, right: -2, top: "50%", height: 2 * S, marginTop: -S, background: theme.negative, transformOrigin: "left", transform: `scaleX(${strike.toFixed(3)})` }} />
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 * S, fontFamily: sansFont, fontWeight: 500, fontSize: 14 * S, color: accent, opacity: verdictIn }}>
            <Ph name="Clock" size={16 * S} color={accent} />
            {held.verdict}
          </div>
        </div>
      </GlassCard>
    </Stage>
  );
};

/* -------------------------------------------------------------------------- */
/* Agent context: your product's features become what the agent knows         */
/* -------------------------------------------------------------------------- */

export const agentContextSchema = z.object({
  ...overlayBase,
  label: z.string(),
  chips: z.array(z.object({ label: z.string(), icon: z.string(), detail: z.string() })),
});
export type AgentContextProps = z.infer<typeof agentContextSchema>;

/** Feature chips drop into the agent's well at their cues, each with what it tells the agent */
export const AgentContext: React.FC<AgentContextProps> = ({ seconds, stage, cues, label, chips }) => {
  const frame = useCurrentFrame();
  return (
    <Stage stage={stage} seconds={seconds} width={CARD_W}>
      <GlassCard theme={theme} radius={RADIUS.widget * S * 0.8} padding={16 * S} style={{ width: CARD_W, display: "flex", flexDirection: "column", gap: 10 * S }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 * S }}>
          <Sun size={7 * S} glow={theme.glow} />
          <CardHead label={label} style={{ flex: 1 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 * S, padding: 10 * S, borderRadius: 12 * S, background: theme.muted }}>
          {chips.map((chip, i) => {
            const p = prog(frame, cueFrame(cues, i, 0.3 + i * 0.7), f(0.5), EASE.MOVE);
            return (
              <div
                key={chip.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10 * S,
                  opacity: p,
                  translate: `0px ${((1 - p) * -26).toFixed(2)}px`,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6 * S,
                    height: 26 * S,
                    padding: `0 ${10 * S}px`,
                    borderRadius: 9999,
                    background: theme.raised,
                    border: `1px solid ${theme.border}`,
                    fontFamily: monoFont,
                    fontSize: 12 * S,
                    color: theme.ink,
                    whiteSpace: "nowrap",
                    flex: "none",
                  }}
                >
                  <Ph name={chip.icon as IconName | "Points"} size={13 * S} color={theme.ink} />
                  {chip.label}
                </span>
                <span style={{ fontFamily: sansFont, fontSize: 13 * S, lineHeight: `${18 * S}px`, color: theme.inkMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {chip.detail}
                </span>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </Stage>
  );
};
