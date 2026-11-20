"use client";

import { Accordion } from "@base-ui/react/accordion";
import Link from "next/link";
import { useState } from "react";
import type { Identity } from "@/content/types";

/**
 * The five ways of working as a typographic index, on Base UI's Accordion
 * (roving focus, aria wiring, hidden-panel handling come from the primitive).
 * Opened with the keyboard it does not animate; that is a high-frequency action.
 */
export function IdentityIndex({ items }: { items: Identity[] }) {
  const [instant, setInstant] = useState(false);

  return (
    <Accordion.Root
      className="idx"
      defaultValue={[items[0].id]}
      data-instant={instant ? "" : undefined}
      onKeyDown={() => setInstant(true)}
      onPointerDown={() => setInstant(false)}
    >
      {items.map((it) => (
        <Accordion.Item key={it.id} value={it.id} className="idx-item">
          <Accordion.Header>
            <Accordion.Trigger className="idx-trigger">
              <span className="idx-n">{it.n}</span>
              <span className="idx-t">{it.title}</span>
              <svg className="idx-plus" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="idx-panel">
            <div className="idx-panel-in">
              <p>{it.line}</p>
              <Link href={it.href} className="link">
                {it.cta} →
              </Link>
            </div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
