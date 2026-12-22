/* LocalBusiness JSON-LD using only verified facts from discovery/business-fact-sheet.md and
   src/data/business.ts (the single source of truth for the business identity). No address,
   hours or ratings — those remain NEEDED on the fact sheet and must not be fabricated.

   areaServed uses named Place/AdministrativeArea entities rather than a GeoCircle: no verified
   latitude/longitude exists for the business (see OWNER-VERIFICATION-NEEDED.md), and a GeoCircle
   whose geoMidpoint carries only a place name — no coordinates, no geoRadius — doesn't actually
   define a circle. Named areas are accurate without requiring coordinates we don't have. */
import { BUSINESS } from "../data/business";

const PRIORITY_TOWNS = [
  "New Cumberland, PA",
  "Lower Allen Township, PA",
  "Mechanicsburg, PA",
  "Camp Hill, PA",
  "Harrisburg, PA",
  "Lemoyne, PA",
  "Enola, PA",
  "Dillsburg, PA",
  "Hershey, PA",
  "Carlisle, PA",
];
const COUNTIES = ["Cumberland County, PA", "Dauphin County, PA", "York County, PA", "Perry County, PA", "Lancaster County, PA", "Lebanon County, PA"];

export function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS.entityId,
    name: BUSINESS.name,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    url: BUSINESS.url,
    areaServed: [
      ...PRIORITY_TOWNS.map((name) => ({ "@type": "Place", name })),
      ...COUNTIES.map((name) => ({ "@type": "AdministrativeArea", name })),
    ],
    description: `${BUSINESS.name}, based in ${BUSINESS.locality}, ${BUSINESS.region}, works within approximately ${BUSINESS.serviceRadiusMiles} miles of New Cumberland, including Cumberland, Dauphin, York, Perry, Lancaster and Lebanon counties.`,
  };
}
