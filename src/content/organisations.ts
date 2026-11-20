/**
 * The five organisations, with the logos supplied by the client (cleaned: TV9's
 * black corners and a stock-site watermark on ETV's were removed). Files live in /public/logos.
 */
export type Org = {
  id: string;
  name: string;
  logo: { src: string; width: number; height: number };
  url?: string;
};

const raw = {
  nachiketa: {
    id: "nachiketa",
    name: "Nachiketa Schooling System",
    logo: { src: "/logos/nachiketa.png", width: 200, height: 50 },
    url: "https://nachiketaschoolingsystem.org",
  },
  sailaxmi: {
    id: "sailaxmi",
    name: "Shree Sailaxmi Foundation",
    logo: { src: "/logos/sailaxmi.png", width: 225, height: 225 },
    url: "https://sailaxmifoundation.com",
  },
  scouts: {
    id: "scouts",
    name: "Bharat Scouts & Guides, Gujarat",
    logo: { src: "/logos/scouts.png", width: 447, height: 447 },
    url: "https://bsgguj.org",
  },
  etv: {
    id: "etv",
    name: "ETV Gujarati News",
    logo: { src: "/logos/etv.png", width: 450, height: 444 },
  },
  tv9: {
    id: "tv9",
    name: "TV9",
    logo: { src: "/logos/tv9.png", width: 512, height: 512 },
  },
} as const;

export type OrgId = keyof typeof raw;

export const orgs: Record<OrgId, Org> = raw;
