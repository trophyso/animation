import React from "react";
import { Img, random, staticFile } from "remotion";
import { z } from "zod";
import { displayFont, monoFont } from "../daylight/fonts";
import { Logo } from "../daylight/Logo";
import { accent, H, theme, W } from "../VideoKit/kit";
import { SkyGround } from "../VideoKit/SkyGround";

export const episodeThumbnailSchema = z.object({
  guest: z.string(),
  /** The guest's role and company */
  role: z.string(),
  /** Their portrait in public/, about 5:6 with the face in the upper middle */
  photo: z.string(),
});
export type EpisodeThumbnailProps = z.infer<typeof episodeThumbnailSchema>;

const EDGE = 96;
const CELL = 114;
const GAP = 10;
const STEP = CELL + GAP;
const COLS = 8;
const ROWS = 7;
/** The grid hangs off the right edge margin, as on the show's cover */
const GRID_LEFT = W - EDGE - (COLS * STEP - GAP);
const GRID_TOP = (H - (ROWS * STEP - GAP)) / 2;
/** The portrait covers whole cells */
const PHOTO = { col: 2, row: 0, cols: 5, rows: 6 } as const;
/** The one user in the segment */
const ONE = { col: 1, row: 4 } as const;

const at = (n: number) => n * STEP;

/** Each column starts lower the further left it is, so the copy keeps clear sky */
const FIRST_ROW = [5, 3, 0, 0, 0, 0, 0, 0];

/**
 * A Segment of One episode's 16:9 thumbnail: the show's cover design (sky,
 * grid of users, one in the accent) with the guest's portrait and name.
 * Used full screen in the episode and as its YouTube thumbnail.
 */
export const EpisodeThumbnail: React.FC<EpisodeThumbnailProps> = ({ guest, role, photo }) => (
  <SkyGround>
    <div style={{ position: "absolute", left: GRID_LEFT, top: GRID_TOP }}>
      {FIRST_ROW.flatMap((first, col) =>
        Array.from({ length: ROWS - first }, (_, i) => {
          const row = first + i;
          const one = col === ONE.col && row === ONE.row;
          return (
            <div
              key={`${col}-${row}`}
              style={{
                position: "absolute",
                left: at(col),
                top: at(row),
                width: CELL,
                height: CELL,
                borderRadius: 10,
                background: one ? accent : `rgba(255,255,255,${(0.22 + random(`cell-${col}-${row}`) * 0.42).toFixed(3)})`,
                boxShadow: one ? "0 12px 40px rgba(60,72,20,0.35)" : undefined,
              }}
            />
          );
        }),
      )}
      <Img
        src={staticFile(photo)}
        style={{
          position: "absolute",
          left: at(PHOTO.col),
          top: at(PHOTO.row),
          width: PHOTO.cols * STEP - GAP,
          height: PHOTO.rows * STEP - GAP,
          objectFit: "cover",
          borderRadius: 24,
          boxShadow: theme.shadowGlass,
        }}
      />
    </div>
    <div style={{ position: "absolute", left: EDGE, top: 112, color: theme.skyInk }}>
      <div style={{ fontFamily: displayFont, fontWeight: 400, fontSize: 158, lineHeight: 0.98, letterSpacing: "-0.045em" }}>
        Segment
        <br />
        of One
      </div>
      <div style={{ fontFamily: monoFont, fontWeight: 400, fontSize: 30, marginTop: 40, color: theme.skyInkMuted }}>The lifecycle marketing podcast</div>
    </div>
    <div style={{ position: "absolute", left: EDGE, bottom: 236, color: theme.skyInk }}>
      <div style={{ fontFamily: displayFont, fontWeight: 400, fontSize: 76, lineHeight: 1.05, letterSpacing: "-0.035em" }}>{guest}</div>
      <div style={{ fontFamily: monoFont, fontWeight: 400, fontSize: 30, marginTop: 14, color: theme.skyInkMuted }}>{role}</div>
    </div>
    <div style={{ position: "absolute", left: EDGE, bottom: 104, display: "flex", alignItems: "center", gap: 18, fontFamily: monoFont, fontSize: 26, color: theme.skyInkMuted }}>
      Presented by
      <Logo width={170} color={theme.skyInk} />
    </div>
  </SkyGround>
);
