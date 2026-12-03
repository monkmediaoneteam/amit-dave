"use client";

import { ArrowRight, Mountain, Quote, Sprout } from "lucide-react";
import { useId, useState } from "react";

const valueIcons = [Quote, Mountain, Sprout];

/**
 * "What He Stands For": one row open at a time, the open row turning into a
 * rich navy card with its explanation and orange icon, closed rows as crisp
 * white cards with circular arrow buttons.
 */
export function Stand({ items }: { items: readonly { title: string; line: string }[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <ul className="stand-list">
      {items.map((v, i) => {
        const isOpen = i === open;
        const Icon = valueIcons[i % valueIcons.length];
        return (
          <li key={v.title} className="stand-item" data-open={isOpen ? "" : undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(i)}
              >
                <span className="stand-left">
                  <span className="stand-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="stand-copy">
                    <span className="stand-title">{v.title}</span>
                    {isOpen ? (
                      <span id={`${id}-${i}`} className="stand-desc">
                        {v.line}
                      </span>
                    ) : null}
                  </span>
                </span>
                {!isOpen ? (
                  <span className="stand-go" aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={2} />
                  </span>
                ) : null}
              </button>
            </h3>
          </li>
        );
      })}
    </ul>
  );
}
