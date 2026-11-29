import type { Status } from "./types";

/**
 * Draft / preview mode. Set NEXT_PUBLIC_SHOW_DRAFT=true to see CONFIRM content
 * with its "Needs confirmation" badge. Leave it unset in production.
 */
export const showDraft = process.env.NEXT_PUBLIC_SHOW_DRAFT === "true";

/** True when something with this status may be rendered in the current mode. */
export const visible = (status: Status) => status !== "CONFIRM" || showDraft;
