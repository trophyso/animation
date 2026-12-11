/**
 * "5 ways Trophy is different" (first explainer, Dec 2026): the copy for its
 * cards, from the cut list. Charlie and Jason recorded it in Riverside; these
 * are the graphics the edit lays over and between their takes.
 */
import type { ChapterCardProps } from "../VideoKit/ChapterCard";
import type { EndCardProps } from "../VideoKit/EndCard";
import type { LowerThirdProps } from "../VideoKit/LowerThird";
import type { TitleCardProps } from "../VideoKit/TitleCard";

export const TITLE: TitleCardProps = {
  title: "5 ways Trophy is ==different==",
  subtitle: "",
  logo: true,
  seconds: 2.4,
};

export const CHAPTERS: readonly string[] = [
  "One agent ==per user==",
  "No ==templates==",
  "No ==journey builders==",
  "Your product data ==is the context==",
  "Every user is ==an experiment==",
];

export const chapter = (i: number): ChapterCardProps => ({
  index: i + 1,
  total: CHAPTERS.length,
  title: CHAPTERS[i],
  subtitle: "",
  seconds: 2.2,
});

/** Roles are a guess until Charlie confirms them */
export const SPEAKERS: Record<"charlie" | "jason", LowerThirdProps> = {
  charlie: { name: "Charlie", role: "Co-founder, Trophy", side: "left", seconds: 4.5 },
  jason: { name: "Jason", role: "Co-founder, Trophy", side: "left", seconds: 4.5 },
};

export const END: EndCardProps = {
  line: "",
  cta: "Book a demo",
  domain: "trophy.so",
  click: true,
  seconds: 4,
};
