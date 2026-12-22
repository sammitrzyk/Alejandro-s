/* Single source of truth for the business identity. Update here when anything official changes
   (name, phone, email, service radius) rather than editing it in a dozen separate files.
   Structured data (src/lib/localBusiness.ts) and shared chrome (SiteHeader, SiteFooter, SeoHead)
   read from this file; body copy elsewhere still spells the name out directly, since there's no
   practical way to pipe a constant into hand-written prose sentences — keep that copy in sync
   with BUSINESS.name by hand when it changes again. */
export const BUSINESS = {
  name: "Alejandro's Landscapes",
  shortName: "Alejandro's",
  /* Names the business has publicly used before this one. Not displayed anywhere automatically —
     kept here only as a record for anyone searching for why an old name might still appear in a
     screenshot, review, or external citation. */
  previousNames: ["Alejandro's Landscaping", "Alejandro's Landscaping & Construction"],
  url: "https://alejandroslandscapes.com",
  domain: "alejandroslandscapes.com",
  phoneDisplay: "(717) 736-6538",
  phoneHref: "tel:+17177366538",
  phoneE164: "+1-717-736-6538",
  email: "contact@alejandroslandscapes.com",
  logo: "/logo.png",
  /* New Cumberland, PA is confirmed as the operating locality. The street address (314 Market
     Street, New Cumberland, PA 17070) is intentionally NOT published here or anywhere on the
     site — see OWNER-VERIFICATION-NEEDED.md. Publishing it depends on confirming the Google
     Business Profile's address-display setting, which this repo has no way to check. */
  locality: "New Cumberland",
  region: "PA",
  serviceRadiusMiles: 30,
  founded: 2019,
  entityId: "https://alejandroslandscapes.com/#business",
  websiteEntityId: "https://alejandroslandscapes.com/#website",
  googleMapsPlaceId: "ChIJ94VMK0D4_i8RRhZGJkR9ZOw",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Alejandro%27s+Landscapes&query_place_id=ChIJ94VMK0D4_i8RRhZGJkR9ZOw",
} as const;
