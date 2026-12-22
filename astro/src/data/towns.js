/* Town pages. Ported from ui_kits/website/TownPage.jsx. Only towns with a documented local
   project get real local photography; the rest get a generic intro and recent work from
   nearby towns, labelled with where it was actually done. */
export const TOWNS_DATA = [
  { slug: "new-cumberland-pa", town: "New Cumberland", county: "Cumberland County",
    title: "New Cumberland Landscaping & Hardscaping Projects | Alejandro's",
    h1: "New Cumberland Landscaping & Hardscaping",
    description: "Alejandro's Landscapes is based in New Cumberland, PA. See completed local patio, driveway and walkway projects and request a free estimate.",
    intro: "Alejandro's Landscapes is based in New Cumberland and does landscaping, hardscaping and commercial grounds work across the borough and the neighbouring west shore towns.",
    note: "This is home ground for the crew, so New Cumberland jobs are the shortest drive on the schedule.",
    hero: "dw-proof2.jpg", heroAlt: "Paver parking area and walkway in front of a brick home in New Cumberland, PA" },
  { slug: "mechanicsburg-pa", town: "Mechanicsburg", county: "Cumberland County",
    description: "See a completed Mechanicsburg pool patio rebuild and a patio, wall & fire pit project from Alejandro's Landscapes, plus landscaping services available locally. Request a free estimate.",
    intro: "Alejandro's Landscapes builds patios, retaining walls, fire features and landscape beds in Mechanicsburg, about seven miles from our base in New Cumberland.",
    note: "Most of our Mechanicsburg work so far has been backyard hardscaping: patios, walls and fire features.",
    hero: "pool-pavers-after.jpg", heroAlt: "Rebuilt paver pool patio at a home in Mechanicsburg, PA" },
  { slug: "camp-hill-pa", town: "Camp Hill", county: "Cumberland County",
    description: "See Alejandro's Landscapes bed and planting work completed in Camp Hill, PA, plus paver patios, walls and landscape installation available locally. Request a free estimate.",
    intro: "Alejandro's Landscapes does landscape installation, bed work and hardscaping in Camp Hill, a few minutes from our base in New Cumberland.",
    note: "Our documented Camp Hill work so far is planting and bed work: new beds, stone edging and layered shrubs.",
    hero: "landscape-island-bed-fieldstone.jpg", heroAlt: "Curved island bed with fieldstone edging and layered shrubs at a home in Camp Hill, PA" },
  { slug: "lower-allen-township-pa", town: "Lower Allen Township", county: "Cumberland County", generic: true,
    title: "Landscaping & Hardscaping in Lower Allen Township, PA | Alejandro's",
    description: "Patios, walls, walkways, landscape installation and commercial grounds work in Lower Allen Township, PA by Alejandro's Landscapes, bordering our New Cumberland base.",
    intro: "Alejandro's Landscapes does landscaping, hardscaping and commercial grounds work in Lower Allen Township, which borders our base in New Cumberland.",
    note: "Explore recent landscaping and hardscaping projects completed in nearby West Shore communities, each labelled with where it was actually done.",
    hero: "patio-pool-pavers.jpg", heroAlt: "Paver pool patio built by Alejandro's Landscapes",
    extraFaq: { question: "Is Lower Allen Township the same as Upper Allen Township?", answer: "No — they're separate municipalities. Lower Allen Township is the community bordering our base in New Cumberland; Upper Allen Township is a separate township further south, near Mechanicsburg. Both are within our regular service area.", linkLabel: null, href: null } },
];

const TOWN_COUNTY = {
  "Cumberland County": ["Lemoyne", "Wormleysburg", "Shiremanstown", "Enola", "Summerdale", "Lisburn", "Grantham", "Boiling Springs", "New Kingstown", "Carlisle", "Mount Holly Springs"],
  "Dauphin County": ["Highspire", "Steelton", "Harrisburg", "Paxtang", "Penbrook", "Middletown", "Colonial Park", "Linglestown", "Dauphin", "Hummelstown", "Hershey", "Grantville"],
  "York County": ["Lewisberry", "Goldsboro", "Etters", "Newberrytown", "Dillsburg", "Wellsville", "Rossville", "Emigsville", "Franklintown", "Manchester", "Mount Wolf", "Dover", "York"],
  "Perry County": ["Marysville", "Shermans Dale", "New Bloomfield"],
  "Lancaster County": ["Bainbridge", "Elizabethtown", "Maytown"],
  "Lebanon County": ["Campbelltown", "Palmyra"],
};
const TOWN_RING = {
  "0–8 miles": ["Lemoyne", "Wormleysburg", "Highspire", "Steelton", "Harrisburg", "Shiremanstown", "Lewisberry", "Goldsboro", "Etters", "Enola", "Summerdale", "Marysville"],
  "8–15 miles": ["Paxtang", "Penbrook", "Newberrytown", "Middletown", "Colonial Park", "Lisburn", "Dillsburg", "Grantham", "Linglestown", "Dauphin", "Hummelstown", "Boiling Springs", "Wellsville", "New Kingstown", "Shermans Dale", "Hershey"],
};
const TOWN_HEROES = [
  ["patio-raised-wall-dusk.jpg", "Raised paver patio with lit steps at dusk, built by Alejandro's Landscapes"],
  ["firepit-seatwall-night.jpg", "Seat wall and fire pit lit at night, built by Alejandro's Landscapes"],
  ["patio-pool-pavers.jpg", "Paver pool patio built by Alejandro's Landscapes"],
  ["stone-edge-bed.jpg", "Stone-edged planting bed installed by Alejandro's Landscapes"],
  ["hero-firepit-wall-night.jpg", "Retaining wall and fire pit lit at night, built by Alejandro's Landscapes"],
];

/* Per-town meta descriptions: no documented local project exists for these generic towns, so the
   description must not claim one. Instead of one flat template repeated for every town (a
   technical-SEO defect — near-duplicate, misleading metadata), each description rotates across
   five honest sentence structures and is distinguished using two real facts already on the page:
   the town's actual county and its real distance tier from New Cumberland. */
const DESCRIPTION_VARIANTS = [
  (town, county, dist) => `Alejandro's Landscapes provides landscaping, hardscaping and commercial grounds services in ${town}, ${county}, ${dist}. Explore available services and request a free estimate.`,
  (town, county, dist) => `Looking for a local landscaper in ${town}, PA? Alejandro's Landscapes offers paver patios, retaining walls, walkways and landscape installation ${dist}.`,
  (town, county, dist) => `${town} homeowners and businesses in ${county} can reach Alejandro's Landscapes for paver patios, retaining walls and landscape installation, ${dist}.`,
  (town, county, dist) => `Alejandro's Landscapes serves ${town}, PA in ${county}, offering hardscaping, landscaping and commercial grounds work ${dist}. Request a free estimate.`,
  (town, county, dist) => `From paver patios to landscape installation, Alejandro's Landscapes serves ${town} and the rest of ${county}, ${dist}.`,
];
const DISTANCE_PHRASE = {
  "0–8 miles": "just minutes from our New Cumberland base",
  "8–15 miles": "a short drive from our New Cumberland base",
  "15–20 miles": "within our New Cumberland-area service radius",
};

Object.entries(TOWN_COUNTY).forEach(([county, towns]) => towns.forEach((town) => {
  const slug = town.toLowerCase().replace(/ /g, "-") + "-pa";
  if (TOWNS_DATA.some((x) => x.slug === slug)) return;
  const ring = Object.keys(TOWN_RING).find((r) => TOWN_RING[r].includes(town)) || "15–20 miles";
  const where = ring === "0–8 miles" ? "within about eight miles of" : ring === "8–15 miles" ? "about eight to fifteen miles from" : "about fifteen to twenty miles from";
  const [hero, heroAlt] = TOWN_HEROES[TOWNS_DATA.length % TOWN_HEROES.length];
  const variant = DESCRIPTION_VARIANTS[TOWNS_DATA.length % DESCRIPTION_VARIANTS.length];
  TOWNS_DATA.push({
    slug, town, county, hero, heroAlt, generic: true,
    description: variant(town, county, DISTANCE_PHRASE[ring]),
    intro: `Alejandro's Landscapes does landscaping, hardscaping and commercial grounds work in ${town}, ${where} our base in New Cumberland.`,
    note: `Explore recent landscaping and hardscaping projects completed in nearby ${county} communities, each labelled with where it was actually done.`,
  });
}));

export const TOWN_SERVICES = [
  ["Paver patios", "/hardscaping/paver-patios/", "New patios, rebuilds and patios with steps, seat walls or fire features."],
  ["Retaining walls", "/hardscaping/retaining-walls/", "Walls that hold a slope or support a patio or walkway."],
  ["Walkways & steps", "/hardscaping/walkways/", "Front walks and entry steps built on a compacted stone base."],
  ["Paver driveways", "/hardscaping/paver-driveways/", "Paver driveways and parking areas with matching walks."],
  ["Tree removal", "/landscaping/tree-removal/", "Tree removal and trimming for dead, damaged or unwanted trees."],
  ["Landscape installation", "/landscaping/installation/", "New beds, shrubs, decorative stone and edging."],
  ["Mulch & bed work", "/landscaping/mulch-beds/", "Re-cutting bed edges and refreshing mulch."],
  ["Shrub & hedge trimming", "/landscaping/trimming/", "Shaping shrubs and hedges, and dealing with overgrown ones."],
  ["Commercial landscaping", "/commercial-landscaping/", "Grounds maintenance for offices, practices and managed properties."],
];

export function townProjects(town, PROJECT_STUDIES, PROJECT_CARDS) {
  const s = PROJECT_STUDIES.filter((p) => p.townVerified && p.town.startsWith(town))
    .map((p) => ({ img: p.hero, alt: p.heroAlt, title: p.short, scope: p.result, href: "/projects/" + p.slug + "/", study: true }));
  const c = PROJECT_CARDS.filter((p) => p.town.startsWith(town))
    .map((p) => ({ img: p.img, alt: p.alt, title: p.title, scope: p.scope, href: p.href }));
  return [...s, ...c];
}

export function nearbyProjects(PROJECT_STUDIES) {
  return PROJECT_STUDIES.filter((p) => p.townVerified)
    .map((p) => ({ img: p.hero, alt: p.heroAlt, title: p.short, place: p.town, scope: p.result, href: "/projects/" + p.slug + "/", study: true }));
}
