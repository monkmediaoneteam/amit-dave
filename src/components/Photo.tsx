import Image from "next/image";
import type { PhotoSlot } from "@/content/photos";

/** A picture slot from src/content/photos.ts. Until a file is supplied it shows its brief on a plain panel. */
export function Photo({ slot, sizes = "(min-width: 900px) 40vw, 90vw" }: { slot: PhotoSlot; sizes?: string }) {
  return (
    <div className="photo" style={{ aspectRatio: slot.ratio }}>
      {slot.src ? (
        <Image src={slot.src} alt={slot.alt} fill sizes={sizes} style={{ objectPosition: slot.position || "center" }} />
      ) : (
        <span className="photo-empty">
          <b>Photo to be added</b>
          {slot.brief}
        </span>
      )}
    </div>
  );
}
