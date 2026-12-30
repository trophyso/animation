import React from "react";
import { Folder, Still } from "remotion";
import { KitSet } from "../VideoKit/Compositions";
import { H, W } from "../VideoKit/kit";
import { EPISODES, HOSTS } from "./copy";
import { EpisodeThumbnail, episodeThumbnailSchema } from "./EpisodeThumbnail";

/** Segment of One, the podcast: the hosts' name cards, and each episode's thumbnail and guest name card */
export const SegmentOfOneCompositions: React.FC = () => (
  <Folder name="SegmentOfOne">
    <KitSet prefix="SegmentOfOne" speakers={HOSTS} />
    {Object.entries(EPISODES).map(([id, e]) => (
      <React.Fragment key={id}>
        <Still id={`SegmentOfOne-${id}-Thumbnail`} component={EpisodeThumbnail} schema={episodeThumbnailSchema} defaultProps={e} width={W} height={H} />
        <KitSet prefix={`SegmentOfOne-${id}`} speakers={{ guest: { name: e.guest, role: e.role, side: "left", seconds: 4.5 } }} />
      </React.Fragment>
    ))}
  </Folder>
);
