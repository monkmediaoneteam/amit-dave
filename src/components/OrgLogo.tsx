import Image from "next/image";
import type { Org } from "@/content/organisations";

/** An organisation's logo in a white tile. Wide logos (Nachiketa) get a wider tile. */
export function OrgLogo({ org, size = "md" }: { org: Org; size?: "sm" | "md" | "lg" }) {
  const wide = org.logo.width / org.logo.height > 2;
  return (
    <span className="logo" data-size={size} data-wide={wide ? "" : undefined}>
      <Image src={org.logo.src} alt={`${org.name} logo`} width={org.logo.width} height={org.logo.height} sizes="160px" />
    </span>
  );
}
