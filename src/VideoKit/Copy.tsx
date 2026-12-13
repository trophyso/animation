import React from "react";
import { Words } from "../OneAgentPerUser/components/Words";

/**
 * Copy written in word by word (the product videos' entrance). Text uses the
 * daylight ==mark== syntax; marked words take `accent`.
 */
export const KitWords: React.FC<{ text: string; start: number; index?: number; accent: string }> = ({ text, start, index, accent }) => (
  <Words text={text.replace(/==([^=]+)==/g, "{$1}")} start={start} index={index} accent={accent} />
);

/** Words in a line, for continuing a stagger onto the next line */
export const words = (text: string): number => text.split(" ").length;
