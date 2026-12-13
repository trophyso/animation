/**
 * The product overlays for "5 ways Trophy is different", with their copy.
 * Cues are placeholders here; the edit's build computes them from the word
 * timings of the cut and renders with --props.
 */
import type React from "react";
import type { z } from "zod";
import { AgentContext, agentContextSchema, Guardrails, guardrailsSchema, Objectives, objectivesSchema, TemplateStack, templateStackSchema, UserCounter, userCounterSchema } from "./Cards";
import { LegacyChips, legacyChipsSchema } from "./LegacyChips";
import { AgentRun, agentRunSchema, BrandKit, brandKitSchema, FounderMail, founderMailSchema } from "./Widgets";

type Overlay<S extends z.AnyZodObject> = { id: string; component: React.FC<z.infer<S>>; schema: S; defaults: z.infer<S> };
const overlay = <S extends z.AnyZodObject>(o: Overlay<S>) => o;

const base = { stage: "panel" as const, seconds: 8 };

export const OVERLAYS = [
  overlay({
    id: "LegacyChips",
    component: LegacyChips,
    schema: legacyChipsSchema,
    defaults: {
      ...base,
      cues: [0.4, 0.9, 1.4, 1.9, 2.4, 5.2],
      chips: [
        { label: "Cohorts", icon: "Users" },
        { label: "Segments", icon: "Target" },
        { label: "Journeys", icon: "FlowArrow" },
        { label: "Templates", icon: "EnvelopeSimple" },
        { label: "A/B tests", icon: "ArrowsClockwise" },
      ],
    },
  }),
  overlay({
    id: "Objectives",
    component: Objectives,
    schema: objectivesSchema,
    defaults: {
      ...base,
      seconds: 12,
      cues: [2, 3, 4, 4.6, 7],
      rows: [
        { name: "Activation", detail: "First lesson within 3 days", icon: "Sparkle" },
        { name: "Engagement", detail: "3 or more sessions a week", icon: "Fire" },
        { name: "Retention", detail: "Back within 7 days", icon: "ArrowsClockwise" },
        { name: "Conversion", detail: "Upgrade to Pro", icon: "TrendUp" },
      ],
      footer: "Every user’s agent works toward these",
    },
  }),
  overlay({
    id: "Templates",
    component: TemplateStack,
    schema: templateStackSchema,
    defaults: {
      ...base,
      seconds: 10,
      cues: [0.5, 6.5],
      title: "Templates to write",
      templates: ["Welcome", "Day 3 nudge", "Streak at risk", "Win-back", "Upgrade offer", "Milestone hit", "Weekly recap", "Trial ending"],
      variants: ["Version 1"],
      unit: "",
      answer: "Every email written ==for one user==",
    },
  }),
  overlay({
    id: "Variants",
    component: TemplateStack,
    schema: templateStackSchema,
    defaults: {
      ...base,
      seconds: 12,
      cues: [0.5, 3, 9],
      title: "To test, write",
      templates: ["Welcome", "Day 3 nudge", "Win-back", "Upgrade offer"],
      variants: ["Variant A", "Variant B", "Variant C", "Variant D"],
      unit: "versions",
      answer: "Every user is ==an experiment==",
    },
  }),
  overlay({
    id: "BrandKit",
    component: BrandKit,
    schema: brandKitSchema,
    defaults: {
      ...base,
      cues: [2, 4],
      label: "Brand kit",
      by: "set by you",
      voice: ["Playful", "Warm", "Direct"],
      voiceActive: 1,
      neverSay: ["Last chance", "Don’t lose", "!!"],
      limit: "3",
      limitUnit: "per week",
      verified: "Every message checked against your kit",
    },
  }),
  overlay({
    id: "FounderMail",
    component: FounderMail,
    schema: founderMailSchema,
    defaults: {
      ...base,
      cues: [0.3, 1, 6.5],
      from: "You, founder",
      time: "09:14",
      subject: "Saw your first three lessons",
      body: "Hey Maya, that’s really cool! Have you tried ==streaks== yet? Maybe that would really help you keep going.",
    },
  }),
  overlay({
    id: "UserCounter",
    component: UserCounter,
    schema: userCounterSchema,
    defaults: {
      ...base,
      cues: [0.3, 2.3, 4.3, 6],
      steps: [
        { count: 1, label: "You write to them yourself", tone: "positive" },
        { count: 10, label: "Still doable", tone: "positive" },
        { count: 100, label: "Starts to get hard", tone: "caution" },
        { count: 3000000, label: "Nobody can", tone: "negative" },
      ],
    },
  }),
  overlay({
    id: "Guardrails",
    component: Guardrails,
    schema: guardrailsSchema,
    defaults: {
      ...base,
      seconds: 12,
      cues: [4],
      rows: [
        { name: "Quiet hours", value: "21:00–08:00", unit: "local", icon: "Clock" },
        { name: "Sending limit", value: "3", unit: "per week", icon: "EnvelopeSimple" },
        { name: "Channels", value: "Push, email", unit: "", icon: "BellSimple" },
      ],
      held: { who: "Maya · Learnr · due", at: "03:00 local", verdict: "Held for quiet hours, sends at 08:10" },
    },
  }),
  overlay({
    id: "AgentContext",
    component: AgentContext,
    schema: agentContextSchema,
    defaults: {
      ...base,
      seconds: 10,
      cues: [2, 3.5, 5, 6.5],
      label: "What the agent knows",
      chips: [
        { label: "Streaks", icon: "Fire", detail: "18 days, at risk tonight" },
        { label: "Goals", icon: "Target", detail: "3 of 5 runs this week" },
        { label: "Training plan", icon: "Timer", detail: "Week 3, missed Thursday" },
        { label: "Revision plan", icon: "Medal", detail: "Exam in 12 days" },
      ],
    },
  }),
  overlay({
    id: "AgentRun",
    component: AgentRun,
    schema: agentRunSchema,
    defaults: {
      ...base,
      seconds: 14,
      cues: [0.6, 8],
      user: { name: "Alex M.", initials: "AM", stage: "At-risk WAU" },
      chip: "Runr",
      knowsLabel: "What the agent knows",
      signals: ["Missed Tuesday and Thursday sessions", "Usually trains around 6pm", "Longest run 18.1 km, 3 km short of a half marathon", "#4 on the London leaderboard"],
      trio: { objective: "Retain", channel: "Push", send: "5:45pm" },
      channel: "push",
    },
  }),
] as const;
