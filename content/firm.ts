/** Single source of truth for firm details (per build-prompt §5). */
export const firm = {
  name: "GS Law Firm",
  alternateNames: ["GS Law Firm Hyderabad"],
  established: 2023,
  address: {
    line1: "Sri Ramnagar Block C",
    line2: "Kondapur, Gachibowli",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500084",
    country: "IN",
    /** Canonical one-line NAP address (must match GBP / citations and public/llms.txt). */
    full: "Sri Ramnagar Block C, Kondapur, Gachibowli, Hyderabad, Telangana 500084",
  },
  // Place pin (!3d/!4d) for the Maps CID below, distinct from the viewport centre.
  geo: { lat: 17.4607332, lng: 78.3493799 },
  phone: "+91 99638 47704",
  phoneE164: "+919963847704",
  whatsapp: "919963847704",
  email: "sunithags@gmail.com",
  publicEmail: "sunitha@sindhole.com",
  hours: "Monday–Saturday · 10:00 AM – 6:00 PM",
  hoursShort: "Mon–Sat · 10:00–18:00 IST",
  mapsUrl: "https://www.google.com/maps?cid=5956807036815108452",
  linkedin: "https://www.linkedin.com/in/aitha-sunitha/",
  /**
   * Google Business Profile, as its permanent CID URL (all maps.app.goo.gl
   * share links resolve to this same listing). Used for sameAs and links.
   */
  googleBusinessProfile: "https://www.google.com/maps?cid=5956807036815108452",
  tagline: "For your peace of mind. Forever.",
  /**
   * Neighbourhoods we'll list under `areaServed` in LocalBusiness /
   * LegalService JSON-LD. Listed roughly in order of proximity to
   * Kondapur, Google parses this list for local-pack ranking and
   * "lawyers near me" intent matching.
   */
  areasServed: [
    "Kondapur",
    "Gachibowli",
    "Madhapur",
    "Hi-Tech City",
    "Kothaguda",
    "Hafeezpet",
    "Miyapur",
    "Nallagandla",
    "Serilingampally",
    "Tellapur",
    "Manikonda",
    "Jubilee Hills",
    "Banjara Hills",
    "Nanakramguda",
    "Financial District",
    "Hyderabad",
    "Secunderabad",
  ],
} as const;

/** Exact NAP block for citations and on-page consistency checks. */
export const firmNap = {
  name: firm.name,
  street: `${firm.address.line1}, ${firm.address.line2}`,
  locality: `${firm.address.city}, ${firm.address.region} ${firm.address.postalCode}`,
  phone: firm.phone,
  email: firm.publicEmail,
  oneLine: `${firm.name}, ${firm.address.full}, ${firm.phone}`,
} as const;

export type Firm = typeof firm;
