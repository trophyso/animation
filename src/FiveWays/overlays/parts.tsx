import React from "react";
import { monoFont, sansFont } from "../../daylight/fonts";
import { Ph, type IconName } from "../../daylight/icons";
import { RADIUS } from "../../daylight/tokens";
import { theme } from "../../VideoKit/kit";

/** Web sizes are drawn at 2x in the video's panel */
export const S = 2;

/** A card's head: mono label on the left, muted mono note on the right (.dl-label) */
export const CardHead: React.FC<{ label: string; note?: string; style?: React.CSSProperties }> = ({ label, note, style }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: monoFont, fontSize: 12 * S, lineHeight: `${16 * S}px`, ...style }}>
    <span style={{ color: theme.inkMuted }}>{label}</span>
    {note ? <span style={{ color: theme.inkSubtle }}>{note}</span> : null}
  </div>
);

/** A form row: icon tile, name and detail, and whatever sits on the right */
export const Row: React.FC<{ icon: IconName | "Points"; name: string; detail?: string; right?: React.ReactNode; style?: React.CSSProperties }> = ({
  icon,
  name,
  detail,
  right,
  style,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12 * S,
      padding: `${10 * S}px ${12 * S}px`,
      borderRadius: RADIUS.card * S * 0.75,
      background: theme.raised,
      border: `1px solid ${theme.border}`,
      boxSizing: "border-box",
      ...style,
    }}
  >
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32 * S,
        height: 32 * S,
        borderRadius: 8 * S,
        background: theme.muted,
        flex: "none",
      }}
    >
      <Ph name={icon} size={16 * S} color={theme.ink} />
    </span>
    <span style={{ display: "flex", flexDirection: "column", gap: 2 * S, minWidth: 0, flex: 1 }}>
      <span style={{ fontFamily: sansFont, fontWeight: 500, fontSize: 14 * S, lineHeight: `${20 * S}px`, color: theme.ink }}>{name}</span>
      {detail ? <span style={{ fontFamily: monoFont, fontSize: 11 * S, lineHeight: `${14 * S}px`, color: theme.inkSubtle }}>{detail}</span> : null}
    </span>
    {right}
  </div>
);

/** A switch, on in the accent, sliding by `on` 0..1 */
export const Toggle: React.FC<{ on: number; accent: string }> = ({ on, accent }) => {
  const w = 36 * S;
  const h = 20 * S;
  const knob = h - 4 * S;
  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        width: w,
        height: h,
        borderRadius: h,
        background: on > 0.5 ? accent : theme.border,
        flex: "none",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 2 * S,
          left: 2 * S + on * (w - knob - 4 * S),
          width: knob,
          height: knob,
          borderRadius: knob,
          background: theme.raised,
          boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
        }}
      />
    </span>
  );
};

/** A muted mono field value, as in the site's forms */
export const Field: React.FC<{ value: string; unit?: string; style?: React.CSSProperties }> = ({ value, unit, style }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "baseline",
      gap: 6 * S,
      padding: `${4 * S}px ${10 * S}px`,
      borderRadius: 8 * S,
      background: theme.muted,
      fontFamily: monoFont,
      fontSize: 13 * S,
      lineHeight: `${18 * S}px`,
      color: theme.ink,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {value}
    {unit ? <span style={{ color: theme.inkSubtle, fontSize: 11 * S }}>{unit}</span> : null}
  </span>
);
