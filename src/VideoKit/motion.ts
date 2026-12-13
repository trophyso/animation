import type React from "react";
import { prog } from "../daylight/motion";
import { EASE } from "../daylight/tokens";
import { ENTER, EXIT, f } from "./kit";

/**
 * The shared exit: copy fades out of a light blur and settles 8px, over the
 * last EXIT seconds of a piece that lasts `seconds`.
 */
export const exitStyle = (frame: number, seconds: number, dy = 8): React.CSSProperties => {
  const p = prog(frame, f(seconds - EXIT), f(EXIT), EASE.SOFT);
  if (p <= 0) return {};
  return { opacity: 1 - p, translate: `0px ${(p * dy).toFixed(3)}px`, filter: `blur(${(p * 2).toFixed(3)}px)` };
};

/** The shared entrance for a card: fade and rise 16px over ENTER seconds */
export const enterStyle = (frame: number, startSeconds = 0, dy = 16): React.CSSProperties => {
  const p = prog(frame, f(startSeconds), f(ENTER), EASE.OUT);
  return { opacity: p, translate: `0px ${((1 - p) * dy).toFixed(3)}px` };
};
