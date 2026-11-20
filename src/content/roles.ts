import type { Role } from "./types";

/**
 * Roles are listed without years on purpose: the questionnaire's dates are
 * partly illegible and the legacy site's dates conflict with it.
 * Roles read from the handwritten Q8 table but not yet confirmed
 * (Director, Conceptual Director, further organisations) are in CONTENT-INVENTORY.md.
 */
export const roles: Role[] = [
  {
    id: "campus-director",
    title: "Campus Director",
    organisation: "Nachiketa Schooling System",
    url: "https://nachiketaschoolingsystem.org",
    state: "current",
    status: "verified",
  },
  {
    id: "chairman",
    title: "Chairman",
    organisation: "Shree Sailaxmi Foundation",
    url: "https://sailaxmifoundation.com",
    state: "current",
    status: "verified",
  },
  {
    id: "scouts",
    title: "IT Committee Head",
    organisation: "Gujarat State Bharat Scouts & Guides",
    url: "https://bsgguj.org",
    status: "pending",
  },
  {
    id: "senior-producer",
    title: "Senior Producer",
    organisation: "TV9 News",
    state: "past",
    status: "verified",
  },
  {
    id: "bulletin-producer",
    title: "Bulletin Producer",
    organisation: "ETV Gujarati News",
    state: "past",
    status: "verified",
  },
];
