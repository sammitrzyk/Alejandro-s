/* LocalBusiness JSON-LD using only verified facts from discovery/business-fact-sheet.md:
   name, phone, email, and the New Cumberland, PA service area. No address, hours or ratings —
   those remain NEEDED on the fact sheet and must not be fabricated.

   areaServed uses named Place/AdministrativeArea entities rather than a GeoCircle: no verified
   latitude/longitude exists for the business (see OWNER-VERIFICATION-NEEDED.md), and a GeoCircle
   whose geoMidpoint carries only a place name — no coordinates, no geoRadius — doesn't actually
   define a circle. Named areas are accurate without requiring coordinates we don't have. */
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
    "@id": "https://alejandroslandscapes.com/#business",
    name: "Alejandro's Landscaping",
    telephone: "+1-717-736-6538",
    email: "contact@alejandroslandscapes.com",
    url: "https://alejandroslandscapes.com",
    areaServed: [
      ...PRIORITY_TOWNS.map((name) => ({ "@type": "Place", name })),
      ...COUNTIES.map((name) => ({ "@type": "AdministrativeArea", name })),
    ],
    description: "Alejandro's Landscaping, based in New Cumberland, PA, works within approximately 30 miles of New Cumberland, including Cumberland, Dauphin, York, Perry, Lancaster and Lebanon counties.",
  };
}
