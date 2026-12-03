import Link from "next/link";
import { getDoc } from "@/lib/content";

/** "What's next": stated intent only, never announced work. Used on Home and at the end of Story. */
export async function NextChapter() {
  const { nextChapter } = await getDoc("home");
  return (
    <section className="next" aria-labelledby="next-title">
      <div className="next-art-left" aria-hidden="true">
        <svg viewBox="0 0 300 220" fill="none">
          {/* Botanical plant leaves on far left */}
          <path d="M10 182C16 140 24 104 38 68" stroke="#3f6a34" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 132C4 120 -4 102 10 90C24 94 30 112 22 132Z" fill="#5e8d44" />
          <path d="M28 104C44 90 62 92 64 108C48 116 34 114 28 104Z" fill="#4f7c38" />
          <path d="M18 156C36 144 52 146 54 162C38 168 24 164 18 156Z" fill="#6b9d4e" />
          {/* Desk shelf */}
          <rect x="0" y="182" width="286" height="38" rx="4" fill="#f7e8d4" />
          <line x1="0" y1="182" x2="286" y2="182" stroke="#e5caa7" strokeWidth="2" />
          {/* Film reel */}
          <circle cx="222" cy="144" r="38" fill="#ffffff" stroke="#163d6b" strokeWidth="3" />
          <circle cx="222" cy="144" r="10" fill="#f58a1f" />
          <circle cx="222" cy="120" r="6" fill="#e5edf7" stroke="#163d6b" strokeWidth="2" />
          <circle cx="244" cy="134" r="6" fill="#e5edf7" stroke="#163d6b" strokeWidth="2" />
          <circle cx="238" cy="162" r="6" fill="#e5edf7" stroke="#163d6b" strokeWidth="2" />
          <circle cx="206" cy="162" r="6" fill="#e5edf7" stroke="#163d6b" strokeWidth="2" />
          <circle cx="200" cy="134" r="6" fill="#e5edf7" stroke="#163d6b" strokeWidth="2" />
          {/* Clapperboard */}
          <g transform="translate(124 108)">
            <rect x="0" y="16" width="84" height="58" rx="6" fill="#163d6b" />
            <polygon points="36,34 36,56 56,45" fill="#ffb066" />
            <g transform="rotate(-14 0 16)">
              <rect x="0" y="0" width="86" height="15" rx="3" fill="#1c4a80" />
              <path d="M12 0L22 15M32 0L42 15M52 0L62 15M72 0L82 15" stroke="#ffffff" strokeWidth="5" />
            </g>
          </g>
          {/* Stacked hardcover books */}
          <rect x="36" y="154" width="104" height="28" rx="4" fill="#ffffff" stroke="#163d6b" strokeWidth="2.2" />
          <rect x="42" y="160" width="90" height="16" rx="2" fill="#fff3e2" />
          <rect x="32" y="128" width="98" height="26" rx="4" fill="#f58a1f" />
          <line x1="44" y1="135" x2="116" y2="135" stroke="#fff3e2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      <div className="wrap next-grid">
        <div className="next-left">
          <p id="next-title" className="next-eyebrow">
            <span className="stand-eyebrow-rule" aria-hidden="true" />
            <span>{nextChapter.heading}</span>
          </p>
          <p className="next-display reveal">
            {nextChapter.display.map((w, i) => (
              <span key={w} className={i === nextChapter.display.length - 1 ? "next-last" : undefined}>
                {w}
                {i === nextChapter.display.length - 1 ? (
                  <svg className="next-swash" viewBox="0 0 180 14" fill="none" aria-hidden="true">
                    <path d="M3 10.5C56 3.5 122 2.5 177 8.5" stroke="#f58a1f" strokeWidth="3.2" strokeLinecap="round" />
                  </svg>
                ) : null}
              </span>
            ))}
          </p>
        </div>

        <div className="next-body">
          <p className="lede">{nextChapter.body}</p>
          <p className="small">{nextChapter.footnote}</p>
          <Link href={nextChapter.cta.href} className="btn">
            {nextChapter.cta.label}
          </Link>
        </div>
      </div>

      <div className="next-art-right" aria-hidden="true">
        <svg viewBox="0 0 260 220" fill="none">
          {/* Flowing film strip */}
          <path
            d="M128 150C155 95 192 52 260 18L260 54C208 82 178 115 156 158Z"
            fill="#f58a1f"
            fillOpacity="0.18"
          />
          <path
            d="M140 152C168 100 202 62 260 32"
            stroke="#f58a1f"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          {/* Open book */}
          <path
            d="M150 162C116 144 74 146 32 162L14 198C62 184 108 184 148 202C186 184 226 186 258 198L258 158C220 146 182 146 150 162Z"
            fill="#ffffff"
            stroke="#d5dfe9"
            strokeWidth="2"
          />
          <path d="M150 162V202" stroke="#163d6b" strokeWidth="2.2" />
          <path
            d="M52 172C82 162 110 162 134 172M44 184C76 174 108 174 134 184"
            stroke="#e4eaf2"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
}
