import { cloneElement, type ReactElement, type ReactNode } from "react";

// Translators can move a link or emphasis with the phrase it belongs to.
export function formatCopy(text: string, elements: ReactElement[]): ReactNode[] {
  const parts: ReactNode[] = [];
  let offset = 0;
  for (const match of Array.from(text.matchAll(/<(\d+)>([^<>]*)<\/\1>/g))) {
    parts.push(text.slice(offset, match.index));
    parts.push(cloneElement(elements[Number(match[1]) - 1], { key: match[1] }, match[2]));
    offset = match.index + match[0].length;
  }
  parts.push(text.slice(offset));
  return parts;
}
