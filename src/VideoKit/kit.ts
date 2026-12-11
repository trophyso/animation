/**
 * The video kit: generic, reusable pieces for edited talking-head videos
 * (explainers, launches, webinar cuts). Every piece sits on one sky, the
 * afternoon, with Day-theme cards and the sky's deep-sage accent, so a whole
 * video reads as one place. Cards and copy only; product pictures come from
 * the product scenes (OneAgentPerUser and the daylight widgets).
 */
import { z } from "zod";
import { ACCENTS, THEME, type Sky } from "../daylight/tokens";

export const W = 1920;
export const H = 1080;
export const FPS = 60;

/** Seconds to frames at 60fps */
export const f = (s: number): number => Math.round(s * FPS);

/** The one sky every video uses (decided 2026-12-11) */
export const KIT_SKY: Sky = "afternoon";
export const theme = THEME.day;
export const [accent, accentMuted] = ACCENTS.day[KIT_SKY];

/** Title-safe margins: nothing important closer to the edge than this */
export const SAFE = { x: 120, y: 96 } as const;

/** How long a piece holds, in seconds; the composition's length follows it */
export const secondsSchema = z.number().min(0.5).max(60);

/** Lengths of the shared entrance and exit, in seconds */
export const ENTER = 0.6;
export const EXIT = 0.45;
