"use client";

import { useId, useState } from "react";

/**
 * "What he stands for": one row open at a time, the open row turning into a
 * dark card with its explanation, as in the reference's process list.
 */
export function Stand({ items }: { items: readonly { title: string; line: string }[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <ul className="stand-list">
      {items.map((v, i) => {
        const isOpen = i === open;
        return (
          <li key={v.title} className="stand-item" data-open={isOpen ? "" : undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(i)}
              >
                {v.title}
                <span className="stand-go" aria-hidden="true">
                  →
                </span>
              </button>
            </h3>
            <p id={`${id}-${i}`} hidden={!isOpen}>
              {v.line}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
