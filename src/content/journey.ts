import type { OrgId } from "./organisations";

/**
 * The career as three stages. Stages are grouped by kind of work, not by year:
 * no dates are published. The ORDER of "Public service" and "Education" is not
 * confirmed with Amit (see CONTENT-INVENTORY.md).
 */
export type Stage = {
  id: string;
  title: string;
  line: string;
  steps: { orgId: OrgId; role: string }[];
};

export const journey: Stage[] = [
  {
    id: "newsroom",
    title: "Newsroom",
    line: "Gujarati television news.",
    steps: [
      { orgId: "etv", role: "Bulletin Producer" },
      { orgId: "tv9", role: "Senior Producer" },
    ],
  },
  {
    id: "service",
    title: "Public service",
    line: "A foundation, and the Scouts.",
    steps: [
      { orgId: "sailaxmi", role: "Chairman" },
      { orgId: "scouts", role: "IT Committee Head" },
    ],
  },
  {
    id: "education",
    title: "Education",
    line: "A school campus.",
    steps: [{ orgId: "nachiketa", role: "Campus Director" }],
  },
];
