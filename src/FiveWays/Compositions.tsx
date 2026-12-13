import React from "react";
import { Composition, Folder } from "remotion";
import { KitSet } from "../VideoKit/Compositions";
import { FPS, H, W } from "../VideoKit/kit";
import { chapter, CHAPTERS, END, SPEAKERS, TITLE } from "./copy";
import { OVERLAYS } from "./overlays";

/** "5 ways Trophy is different": its title, five chapter cards, lower thirds, end card and product overlays */
export const FiveWaysCompositions: React.FC = () => (
  <Folder name="FiveWays">
    <KitSet prefix="FiveWays" title={TITLE} chapters={CHAPTERS.map((_, i) => chapter(i))} speakers={SPEAKERS} end={END} />
    <Folder name="FiveWays-Overlays">
      {OVERLAYS.map((o) => (
        <Composition
          key={o.id}
          id={`FiveWays-${o.id}`}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          component={o.component as React.FC<any>}
          schema={o.schema}
          defaultProps={o.defaults}
          calculateMetadata={({ props }: { props: { seconds: number } }) => ({ durationInFrames: Math.round(props.seconds * FPS) })}
          fps={FPS}
          width={W}
          height={H}
          durationInFrames={1}
        />
      ))}
    </Folder>
  </Folder>
);
