import type { ReactNode } from "react";
import { showDraft } from "@/content/draft";
import type { Block } from "@/content/types";

/** `**bold**` markers in content strings become <strong>. */
export function rich(text: string): ReactNode[] {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/**
 * Wraps CONFIRM content. Production renders nothing at all; draft mode shows
 * the content inside a yellow frame with a "Needs confirmation" badge.
 */
export function Confirm({ note, inline, children }: { note?: string; inline?: boolean; children: ReactNode }) {
  if (!showDraft) return null;
  const Tag = inline ? "span" : "div";
  const Small = inline ? "span" : "p";
  return (
    <Tag className="confirm" data-inline={inline ? "" : undefined}>
      <span className="confirm-badge">Needs confirmation</span>
      {children}
      {note ? <Small className="confirm-note">{note}</Small> : null}
    </Tag>
  );
}

/** One content block, honouring its status tag. `as` picks the element (p or li). */
export function BlockText({ block, as: Tag = "p" }: { block: Block; as?: "p" | "li" }) {
  if (block.status !== "CONFIRM") return <Tag>{rich(block.text)}</Tag>;
  if (showDraft) {
    const note = [block.note, block.fallback ? `Production shows: “${block.fallback.replaceAll("**", "")}”` : null]
      .filter(Boolean)
      .join(" ");
    return (
      <Tag>
        <Confirm inline note={note}>
          {rich(block.text)}
        </Confirm>
      </Tag>
    );
  }
  return block.fallback ? <Tag>{rich(block.fallback)}</Tag> : null;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockText key={i} block={b} />
      ))}
    </>
  );
}

/** A strip across the top of every page in draft mode, so a preview can never be mistaken for the live site. */
export function DraftBanner() {
  if (!showDraft) return null;
  return (
    <p className="draft-banner" role="note">
      Draft preview. Items marked &ldquo;Needs confirmation&rdquo; are hidden on the live site.
    </p>
  );
}
