"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { eventPhotos, eventsCopy } from "@/content/events";

export function EventsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = eventPhotos.length;

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + total) % total));
  }, [total]);
  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, prev, next]);

  const activePhoto = activeIndex !== null ? eventPhotos[activeIndex] : null;

  return (
    <section className="section events-section" data-tone="tint" aria-labelledby="events-title">
      <div className="wrap">
        <div className="events-head">
          <p className="stand-eyebrow">
            <span className="stand-eyebrow-rule" aria-hidden="true" />
            <span>{eventsCopy.eyebrow}</span>
          </p>
          <h2 id="events-title" className="h2">
            {eventsCopy.headingStart} <em>{eventsCopy.headingAccent}</em>
          </h2>
          <p className="lede events-sub">{eventsCopy.intro}</p>
        </div>

        <div className="events-grid">
          {eventPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className="events-card"
              data-span={photo.span}
              onClick={() => setActiveIndex(index)}
              aria-label={`View event photo ${index + 1} of ${total}: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  photo.span === "hero" || photo.span === "wide"
                    ? "(min-width: 960px) 46vw, 92vw"
                    : "(min-width: 960px) 23vw, 46vw"
                }
                style={{ objectFit: "cover", objectPosition: photo.position }}
              />
              <span className="events-card-badge" aria-hidden="true">
                <Expand size={16} strokeWidth={1.8} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null ? (
        <div
          className="events-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Event photo ${activeIndex + 1} of ${total}`}
          onClick={close}
        >
          <div className="events-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="events-lightbox-close"
              onClick={close}
              aria-label="Close photo viewer"
            >
              <X size={20} strokeWidth={2} />
            </button>

            <button
              type="button"
              className="events-lightbox-nav events-lightbox-prev"
              onClick={prev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} strokeWidth={2} />
            </button>

            <div className="events-lightbox-stage">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                style={{ objectFit: "contain" }}
                priority
              />
            </div>

            <button
              type="button"
              className="events-lightbox-nav events-lightbox-next"
              onClick={next}
              aria-label="Next photo"
            >
              <ChevronRight size={24} strokeWidth={2} />
            </button>

            <div className="events-lightbox-footer">
              <span className="events-lightbox-count">
                {activeIndex + 1} / {total}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
