import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Amit Dave · Newsroom. Classroom. Culture.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card rendered with Satori (via next/og) from the supplied portrait. */
export default async function OpengraphImage() {
  const file = await readFile(path.join(process.cwd(), "public/images/amit-dave-portrait.jpg"));
  const src = `data:image/jpeg;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0a0f1f" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 72px" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, color: "#e8b65a" }}>RAJKOT, GUJARAT</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 124, letterSpacing: -4, lineHeight: 1, color: "#ffffff" }}>
            Amit Dave
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 38, color: "#aab0c8" }}>
            Newsroom. Classroom. Culture.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", background: "#ffffff", width: 500, height: 630 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" width={500} height={589} />
        </div>
      </div>
    ),
    size,
  );
}
