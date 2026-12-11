import React from "react";
import { Folder } from "remotion";
import { KitSet } from "../VideoKit/Compositions";
import { chapter, CHAPTERS, END, SPEAKERS, TITLE } from "./copy";

/** "5 ways Trophy is different": its title, five chapter cards, lower thirds and end card */
export const FiveWaysCompositions: React.FC = () => (
  <Folder name="FiveWays">
    <KitSet prefix="FiveWays" title={TITLE} chapters={CHAPTERS.map((_, i) => chapter(i))} speakers={SPEAKERS} end={END} />
  </Folder>
);
