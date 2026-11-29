import Image from "next/image";
import { showDraft } from "@/content/draft";
import type { Org } from "@/content/organisations";

/**
 * An organisation's logo in a white tile. Marks whose usage rights are not
 * confirmed (the two broadcasters) render as a wordmark in the site's own type.
 */
export function OrgLogo({ org, size = "md" }: { org: Org; size?: "md" | "lg" }) {
  if (org.logoStatus === "CONFIRM" && !showDraft) {
    return (
      <span className="wordmark-org" data-size={size}>
        {org.name}
      </span>
    );
  }
  const wide = org.logo.width / org.logo.height > 2;
  return (
    <span
      className="logo"
      data-size={size}
      data-wide={wide ? "" : undefined}
      data-confirm={org.logoStatus === "CONFIRM" ? "" : undefined}
      title={org.logoStatus === "CONFIRM" ? "Needs confirmation: logo usage rights" : undefined}
    >
      <Image src={org.logo.src} alt={`${org.name} logo`} width={org.logo.width} height={org.logo.height} sizes="200px" />
    </span>
  );
}
