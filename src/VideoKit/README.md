# Video kit

Cards for edited talking-head videos (explainers, launches, webinar cuts), all on
the afternoon sky with Day-theme glass and the deep-sage accent. Product pictures
are not here: they come from the product scenes (`OneAgentPerUser`, `daylight/widgets`).

| Piece | Background | Use |
| --- | --- | --- |
| `TitleCard` | sky | The opening title, written in word by word, logo under it |
| `ChapterCard` | sky | A chapter break: `01 / 05`, progress segments, the chapter title |
| `LowerThird` | transparent | A speaker's name and role over their footage |
| `ChapterChip` | transparent | The current chapter, small, in a top corner over footage |
| `EndCard` | sky | Logo, call to action, domain; the pointer presses the button |
| `SkyPlate` | sky (still) | The bare sky, as the editor's background plate |

Every piece takes `seconds` and its composition's length follows it. Copy uses the
daylight `==mark==` syntax for the accent.

## Overlays beside a speaker

`Stage` places a product overlay either in the right-hand panel of the split
layout (`stage: "panel"`, transparent, centred at x 1420 between 1040 and 1800,
so the speaker's window sits at x 120 to 975) or on its own sky (`stage: "full"`).
Overlays take `cues`: seconds from the start of the clip at which each beat lands,
so an edit can time them to the speaker's words. Unset cues fall back to defaults.
The "5 ways" overlays (`src/FiveWays/overlays/`) show the pattern.

A video's own set lives in its own folder (see `src/FiveWays/`): a `copy.ts` with
the props, and a `Compositions.tsx` that registers them with `KitSet` under a prefix.

## Rendering

Cards on the sky, as H.264:

```sh
npx remotion render FiveWays-Title out/FiveWays-Title.mp4 --codec=h264 --crf=16 --pixel-format=yuv420p
```

Transparent pieces need alpha. ProRes 4444 for desktop editors, VP9 WebM for
browser editors:

```sh
npx remotion render FiveWays-LowerThird-Charlie out/lt.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png
npx remotion render FiveWays-LowerThird-Charlie out/lt.webm --codec=vp9 --pixel-format=yuva420p --image-format=png
```
