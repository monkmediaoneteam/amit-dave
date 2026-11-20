/**
 * Slow, constant ticker of the five ways of working (constant motion, so linear).
 * Decorative: the same list is a real nav in the hero. Pauses on hover for fine
 * pointers; under reduced motion it stops and wraps as a static line.
 */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <ul key={k}>
            {items.map((t) => (
              <li key={t}>
                {t}
                <span />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
