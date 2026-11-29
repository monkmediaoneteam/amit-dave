/**
 * The five organisations. Logo files were supplied by the client and live in
 * /public/logos. Usage rights for the two broadcaster marks (ETV, TV9) are not
 * confirmed, so `logoStatus: "CONFIRM"` renders them as plain wordmarks in the
 * site's own type; the official logo appears in draft mode only.
 */
import type { Status } from "./types";

export type Org = {
  id: string;
  name: string;
  logo: { src: string; width: number; height: number };
  logoStatus: Status;
  url?: string;
};

const raw = {
  nachiketa: {
    id: "nachiketa",
    name: "Nachiketa Schooling System",
    logo: { src: "/logos/nachiketa.png", width: 200, height: 50 },
    logoStatus: "CLIENT",
    url: "https://nachiketaschoolingsystem.org",
  },
  sailaxmi: {
    id: "sailaxmi",
    name: "Shree Sailaxmi Foundation",
    logo: { src: "/logos/sailaxmi.png", width: 225, height: 225 },
    logoStatus: "CLIENT",
    url: "https://sailaxmifoundation.com",
  },
  scouts: {
    id: "scouts",
    name: "Gujarat State Bharat Scouts & Guides",
    logo: { src: "/logos/scouts.png", width: 447, height: 447 },
    logoStatus: "CLIENT",
  },
  etv: {
    id: "etv",
    name: "ETV Gujarati News",
    logo: { src: "/logos/etv.png", width: 450, height: 444 },
    logoStatus: "CONFIRM",
  },
  tv9: {
    id: "tv9",
    name: "TV9 Gujarati",
    logo: { src: "/logos/tv9.png", width: 512, height: 512 },
    logoStatus: "CONFIRM",
  },
} as const satisfies Record<string, Org>;

export type OrgId = keyof typeof raw;

export const orgs: Record<OrgId, Org> = raw;
