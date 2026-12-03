"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDES = [
  { src: "/images/about-1.jpg", alt: "Amit Dave arriving at a community gathering" },
  { src: "/images/about-2.png", alt: "Amit Dave greeting a guest on stage" },
  { src: "/images/about-3.jpg", alt: "Amit Dave on stage with fellow organisers and artists" },
  { src: "/images/about-4.png", alt: "Amit Dave on stage during a cultural programme" },
  { src: "/images/about-5.jpg", alt: "Amit Dave lighting the ceremonial lamp with dignitaries" },
];

/** Auto-cycling landscape photo slideshow for the About section. */
export function AboutSlideshow({ ratio = "4 / 3" }: { ratio?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="photo about-slideshow" style={{ aspectRatio: ratio }}>
      {SLIDES.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(min-width: 900px) 40vw, 90vw"
          priority={i === 0}
          className="about-slide"
          data-active={i === index ? "" : undefined}
          style={{ objectFit: "cover", objectPosition: "center 22%" }}
        />
      ))}
      <div className="about-dots" aria-label="Choose photo">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className="about-dot"
            data-active={i === index ? "" : undefined}
            aria-label={`Show photo ${i + 1} of ${SLIDES.length}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
