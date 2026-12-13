import React from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { lerp, prog } from "../../daylight/motion";
import { EASE } from "../../daylight/tokens";
import { AgentRunCard } from "../../daylight/widgets/AgentRunCard";
import { BrandKitCard } from "../../daylight/widgets/BrandKitCard";
import { MailCard } from "../../daylight/widgets/MailCard";
import { accent, f, theme } from "../../VideoKit/kit";
import { cueFrame, overlayBase, Stage } from "../../VideoKit/Stage";
import { S } from "./parts";

const CARD_W = 700;

/* The site's widgets, staged for the video: each keeps its look and takes its motion from cues */

export const brandKitSchema = z.object({
  ...overlayBase,
  label: z.string(),
  by: z.string(),
  voice: z.array(z.string()),
  voiceActive: z.number(),
  neverSay: z.array(z.string()),
  limit: z.string(),
  limitUnit: z.string(),
  verified: z.string(),
});
export type BrandKitProps = z.infer<typeof brandKitSchema>;

/** The brand kit: voice settles on its choice at cues[0], never-say phrases are struck at cues[1], the limit and footer follow */
export const BrandKit: React.FC<BrandKitProps> = ({ seconds, stage, cues, label, by, voice, voiceActive, neverSay, limit, limitUnit, verified }) => {
  const frame = useCurrentFrame();
  const voiceAt = cueFrame(cues, 0, 1);
  const neverAt = cueFrame(cues, 1, 2.5);
  const active = lerp(prog(frame, voiceAt, f(0.5), EASE.MOVE), 0, voiceActive);
  return (
    <Stage stage={stage} seconds={seconds} width={CARD_W}>
      <BrandKitCard
        theme={theme}
        s={S}
        width={CARD_W}
        label={label}
        by={by}
        voice={voice}
        voiceActive={active}
        neverSay={neverSay}
        chipIn={neverSay.map((_, i) => prog(frame, neverAt + f(i * 0.12), f(0.35), EASE.OUT))}
        strike={neverSay.map((_, i) => prog(frame, neverAt + f(0.35 + i * 0.12), f(0.3), EASE.OUT))}
        limit={limit}
        limitUnit={limitUnit}
        limitOpacity={prog(frame, neverAt + f(0.6), f(0.4), EASE.OUT)}
        verified={verified}
        footerOpacity={prog(frame, neverAt + f(0.9), f(0.4), EASE.OUT)}
      />
    </Stage>
  );
};

export const founderMailSchema = z.object({
  ...overlayBase,
  from: z.string(),
  time: z.string(),
  subject: z.string(),
  body: z.string(),
});
export type FounderMailProps = z.infer<typeof founderMailSchema>;

/** An email typed by hand: the subject lands at cues[0], the body types out from cues[1] to cues[2] */
export const FounderMail: React.FC<FounderMailProps> = ({ seconds, stage, cues, from, time, subject, body }) => {
  const frame = useCurrentFrame();
  const subjectAt = cueFrame(cues, 0, 0.3);
  const typeFrom = cueFrame(cues, 1, 0.9);
  const typeTo = cueFrame(cues, 2, seconds - 1.2);
  const typed = prog(frame, typeFrom, Math.max(1, typeTo - typeFrom), [0.3, 0, 0.7, 1]);
  const chars = Math.round(typed * body.replace(/==/g, "").length);
  // A steady caret while it types (a blinking one reads as flicker at video frame rates), gone once it's done
  const caret = 1 - prog(frame, typeTo + f(0.4), f(0.3), EASE.OUT);
  return (
    <Stage stage={stage} seconds={seconds} width={CARD_W}>
      <MailCard
        theme={theme}
        accent={accent}
        s={S}
        width={CARD_W}
        from={from}
        time={time}
        subject={subject}
        subjectOpacity={prog(frame, subjectAt, f(0.4), EASE.OUT)}
        body={body}
        typedChars={chars}
        caretOpacity={typed > 0 ? caret : 0}
      />
    </Stage>
  );
};

export const agentRunSchema = z.object({
  ...overlayBase,
  user: z.object({ name: z.string(), initials: z.string(), stage: z.string() }),
  chip: z.string(),
  knowsLabel: z.string(),
  signals: z.array(z.string()),
  trio: z.object({ objective: z.string(), channel: z.string(), send: z.string() }),
  channel: z.enum(["push", "email"]),
});
export type AgentRunProps = z.infer<typeof agentRunSchema>;

/** The agent's run for one user: signals land one by one from cues[0], the decision trio at cues[1], the footer after */
export const AgentRun: React.FC<AgentRunProps> = ({ seconds, stage, cues, user, chip, knowsLabel, signals, trio, channel }) => {
  const frame = useCurrentFrame();
  const signalsAt = cueFrame(cues, 0, 0.4);
  const trioAt = cueFrame(cues, 1, seconds - 3);
  const sig = signals.map((_, i) => prog(frame, signalsAt + f(i * 0.55), f(0.4), EASE.OUT));
  const tiles = [0, 1, 2].map((i) => prog(frame, trioAt + f(i * 0.15), f(0.4), EASE.OUT));
  return (
    <Stage stage={stage} seconds={seconds} width={CARD_W}>
      <AgentRunCard
        theme={theme}
        s={S * 0.95}
        width={CARD_W}
        user={user}
        chip={chip}
        knowsLabel={knowsLabel}
        signals={signals}
        trio={trio}
        channelIcon={channel === "email" ? "EnvelopeSimple" : "BellSimple"}
        signalOpacities={sig}
        signalRises={sig.map((p) => (1 - p) * 8)}
        dotOpacities={sig}
        tileOpacities={tiles}
        tileRises={tiles.map((p) => (1 - p) * 8)}
        footer
        footerOpacity={prog(frame, trioAt + f(0.6), f(0.4), EASE.OUT)}
      />
    </Stage>
  );
};
