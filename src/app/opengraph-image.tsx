import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Amit Dave: journalism, storytelling, education";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card rendered with Satori (via next/og) from the supplied portrait. */
export default async function OpengraphImage() {
  const file = await readFile(path.join(process.cwd(), "public/images/amit-dave-portrait.jpg"));
  const src = `data:image/jpeg;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 72px" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95, color: "#0b0b0f" }}>
            Amit Dave
            <span style={{ color: "#1c4eff" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 36, color: "#585b70" }}>
            Journalism. Storytelling. Education.
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={630} height={630} style={{ objectFit: "contain", objectPosition: "50% 100%" }} />
      </div>
    ),
    size,
  );
}
