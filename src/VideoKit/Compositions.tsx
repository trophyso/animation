import React from "react";
import { Composition, Folder, Still } from "remotion";
import { ChapterCard, chapterCardSchema, type ChapterCardProps } from "./ChapterCard";
import { EndCard, endCardSchema, type EndCardProps } from "./EndCard";
import { FPS, H, W } from "./kit";
import { ChapterChip, chapterChipSchema, type ChapterChipProps, LowerThird, lowerThirdSchema, type LowerThirdProps } from "./LowerThird";
import { SkyPlate } from "./SkyGround";
import { TitleCard, titleCardSchema, type TitleCardProps } from "./TitleCard";

/** A piece's length follows its `seconds` prop */
const bySeconds = ({ props }: { props: { seconds: number } }) => ({ durationInFrames: Math.round(props.seconds * FPS) });

const size = { fps: FPS, width: W, height: H, durationInFrames: 1 } as const;

/** One video's set of cards, registered under `prefix` */
export const KitSet: React.FC<{
  prefix: string;
  title?: TitleCardProps;
  chapters?: readonly ChapterCardProps[];
  chips?: readonly ChapterChipProps[];
  speakers?: Record<string, LowerThirdProps>;
  end?: EndCardProps;
}> = ({ prefix, title, chapters = [], chips = [], speakers = {}, end }) => (
  <>
    {title ? <Composition id={`${prefix}-Title`} component={TitleCard} schema={titleCardSchema} defaultProps={title} calculateMetadata={bySeconds} {...size} /> : null}
    {chapters.map((c) => (
      <Composition key={c.index} id={`${prefix}-Chapter${c.index}`} component={ChapterCard} schema={chapterCardSchema} defaultProps={c} calculateMetadata={bySeconds} {...size} />
    ))}
    {chips.map((c) => (
      <Composition key={c.index} id={`${prefix}-ChapterChip${c.index}`} component={ChapterChip} schema={chapterChipSchema} defaultProps={c} calculateMetadata={bySeconds} {...size} />
    ))}
    {Object.entries(speakers).map(([key, s]) => (
      <Composition
        key={key}
        id={`${prefix}-LowerThird-${key.charAt(0).toUpperCase()}${key.slice(1)}`}
        component={LowerThird}
        schema={lowerThirdSchema}
        defaultProps={s}
        calculateMetadata={bySeconds}
        {...size}
      />
    ))}
    {end ? <Composition id={`${prefix}-EndCard`} component={EndCard} schema={endCardSchema} defaultProps={end} calculateMetadata={bySeconds} {...size} /> : null}
  </>
);

/**
 * The generic kit, editable in the props panel: the sky plate, title and
 * chapter cards, lower third, chapter chip and end card. Lower thirds and
 * chips have transparent backgrounds: render them with alpha
 * (`--codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png`).
 */
export const VideoKitCompositions: React.FC = () => (
  <Folder name="VideoKit">
    <Still id="VideoKit-SkyPlate" component={SkyPlate} width={W} height={H} />
    <KitSet
      prefix="VideoKit"
      title={{ title: "Your ==title== here", subtitle: "An optional line", logo: true, seconds: 2.4 }}
      chapters={[{ index: 1, total: 5, title: "A ==chapter== title", subtitle: "", seconds: 2.2 }]}
      chips={[{ index: 1, title: "A chapter title", side: "left", seconds: 5 }]}
      speakers={{ speaker: { name: "Name", role: "Role, Trophy", side: "left", seconds: 4.5 } }}
      end={{ line: "", cta: "Book a demo", domain: "trophy.so", click: true, seconds: 4 }}
    />
  </Folder>
);
