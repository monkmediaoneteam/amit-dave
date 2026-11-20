import type { OrgId } from "./organisations";
import type { Status } from "./types";

export type Role = {
  id: string;
  title: string;
  orgId: OrgId;
  state?: "current" | "past";
  status: Status;
};

/**
 * Roles carry no years on purpose: the questionnaire's dates are partly
 * illegible and the legacy site's dates conflict with it.
 */
export const roles: Role[] = [
  { id: "campus-director", title: "Campus Director", orgId: "nachiketa", state: "current", status: "verified" },
  { id: "chairman", title: "Chairman", orgId: "sailaxmi", state: "current", status: "verified" },
  { id: "scouts", title: "IT Committee Head", orgId: "scouts", status: "pending" },
  { id: "senior-producer", title: "Senior Producer", orgId: "tv9", state: "past", status: "verified" },
  { id: "bulletin-producer", title: "Bulletin Producer", orgId: "etv", state: "past", status: "verified" },
];
