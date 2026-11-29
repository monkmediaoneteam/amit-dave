import Image from "next/image";

/**
 * The portrait cutout standing in a flat saffron arch. Nothing is placed over it.
 * The supplied file is small (467 x 550), so it is never shown wider than
 * about 500px; replace it after the planned shoot for a sharper, larger hero.
 */
export function Portrait({
  portrait,
}: {
  portrait: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <div className="hero-figure">
      <div className="hero-figure-in" style={{ aspectRatio: `${portrait.width} / ${portrait.height}` }}>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          priority
          sizes="(min-width: 900px) 500px, 80vw"
          style={{ objectFit: "contain", objectPosition: "50% 100%" }}
        />
      </div>
    </div>
  );
}
