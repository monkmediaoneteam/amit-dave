import type { OrgId } from "./organisations";

export type Initiative = {
  id: string;
  orgId: OrgId;
  role: string;
  summary?: string;
};

export const initiatives: Initiative[] = [
  { id: "school", orgId: "nachiketa", role: "Campus Director", summary: "I run the campus." },
  { id: "foundation", orgId: "sailaxmi", role: "Chairman", summary: "I chair the foundation." },
  { id: "scouts", orgId: "scouts", role: "IT Committee Head" },
];
