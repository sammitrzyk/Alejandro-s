# Owner verification needed

Internal tracking of business facts the website currently states only in generic "ask us" form
because no verified answer exists yet. None of this text is visible to customers — the public
pages now ask the customer to call/ask rather than asserting an unverified claim. This file is
not part of the website build (not under `astro/public` or `astro/src/pages`) and should stay
out of anything that gets deployed.

See also `VERIFY-LIST.md` at the repo root, which documents the original prototype-to-production
content decisions this file continues.

---

## Fire pits & seat walls (`/hardscaping/fire-features/`)

| Question | Why it matters | What's on the page now |
|---|---|---|
| Footing spec for a seat wall / fire pit | Customers ask what's under the feature | "Ask about the footing spec for your project." |
| Gas lines run in-house or subcontracted, permit requirements | Liability / licensing — do not imply in-house gas work without confirming | "Ask whether gas lines are run in-house or subcontracted, and whether a permit is required." |
| Fixture & transformer spec for integrated wall lighting | Affects warranty/quality claims | "Ask about the fixture and transformer spec used." |
| Clearance planned around a fire pit | Safety-adjacent, worth getting right | "Ask what clearance is planned..." |
| Whether retrofitting an existing patio is routine | Sets customer expectations | "Ask whether adding to an existing patio is routine for us..." |
| Township/borough restrictions on open fire features | Varies by municipality — real legal exposure if wrong | "Ask about any township or borough restriction..." |
| Added cost of a fire pit / seat wall | Pricing — do not publish a number without approval | Left as "ask for a breakdown" |

## Grading & drainage (`/hardscaping/drainage/`)

| Question | Why it matters | What's on the page now |
|---|---|---|
| Whether downspout work is included in estimates | Pricing scope | "Ask whether downspout work is included..." |
| How outlets are handled with no daylight to run to | Technical capability claim | "Ask how we handle an outlet..." |
| The fall/grade spec used near a foundation | Technical spec, water-against-foundation is a real risk if wrong | "Ask what fall we grade to..." |
| Whether lawn restoration (seed/sod) is included after excavation | Pricing scope | "Ask whether seed or sod restoration is included..." |
| Grading vs. French drain pricing ranges | Pricing — not published | Left as "ask for grading and a French drain priced separately" |

## Landscape lighting (`/landscaping/landscape-lighting/`)

**Highest-priority open question on this list:** the page previously carried an internal note
reading *"VERIFY LANDSCAPE LIGHTING IS OFFERED AS A STANDALONE SERVICE — the night photography
shows integrated wall lighting on hardscape projects. Confirm whether lighting is sold on its own
... before this page publishes."* That internal admission-of-uncertainty banner has been removed
from the page (it was never meant to be customer-facing), but the underlying business question is
still open: **is landscape lighting something Alejandro's sells as its own job, separate from a
patio/wall build, or is it currently only ever bundled into hardscape work?** The page is live and
indexed either way — if it's bundle-only today, the page should say so rather than imply a
standalone service.

| Question | Why it matters | What's on the page now |
|---|---|---|
| Fixture types & spacing standard for path lighting | Technical spec | "Ask about fixture types and spacing..." |
| Whether tree/facade uplighting is offered | Service-scope claim | "Ask whether tree and facade uplighting is offered..." |
| Whether step lighting is routine on grade-change jobs | Service-scope claim | "Ask whether step lighting is routine..." |
| Low-voltage system spec, transformer sizing, buried-wiring practice | Technical/safety spec | "Ask about the low-voltage system spec..." |
| Whether timers/photocells/app control are offered | Product/service scope | "Ask whether timers, photocells or app control are offered." |
| Fixture brands, electrical scope, whether any line-voltage work is performed and by whom | **Do not imply electrical licensing that hasn't been verified** — this was the original internal warning, now just removed from the page rather than resolved | Fixture-brand and connection-method questions now say "ask," electrical-licensing claim removed entirely, not replaced with an assumption |
| Whether a lighting plan is drawn and how fixture counts are quoted | Sales process | "Ask whether a lighting plan is drawn..." |
| Whether lawn/bed restoration is included after trenching | Pricing scope | "Ask whether lawn and bed restoration is included..." |
| Whether a night-time aiming visit is included | Process/quality claim | "Ask whether a night-time aiming visit is included..." |
| Pricing basis (per fixture vs. per system) | Pricing | "Ask for a pricing breakdown..." |
| Retrofit capability on an existing patio/wall | Service scope | "Ask us to assess your specific retrofit." |
| Whether a new exterior outlet/circuit is ever required and who performs that work | Electrical-licensing adjacent — same caution as above | "Ask whether a new exterior outlet or circuit is ever required..." |
| Fixture brands, connection method, warranty offered | Product/warranty claim | "Ask about the fixture brands, connection method, and any warranty offered." |

Also removed: a placeholder gallery card that had no photo, reading *"[ADD PATH AND UPLIGHTING
PHOTOGRAPHY — the current set shows integrated hardscape lighting only...]"*. The underlying gap
is real: there is no path-lighting or uplighting photography yet, only integrated hardscape
lighting shots. Worth photographing a standalone lighting job the next time one is done, both for
this page and to help answer the "is this a standalone service" question above.

## Sod installation (`/landscaping/sod-installation/`)

| Question | Why it matters | What's on the page now |
|---|---|---|
| Whether grading is included or quoted separately | Pricing scope | "Ask whether grading is included or quoted separately." |
| Whether topsoil is supplied, and at what depth | Service scope | "Ask whether topsoil is supplied and at what depth." |
| Sod type & supplier (bluegrass/fescue/mix) | Product spec | "Ask about the sod type and supplier..." |
| Delivery-to-install window | Freshness/quality claim | "Ask about the window between delivery and installation." |
| Seam staggering, pegging on slopes | Technical/installation-quality spec | "Ask about seam staggering..." |
| Watering guidance provided, follow-up visits offered | Aftercare/service scope | "Ask what watering guidance is provided..." |
| Pricing per square foot installed | Pricing | "Ask for a breakdown." |

## Christmas light installation (`/landscaping/christmas-light-installation/`) — carried over from Phase 1

Still open: real pricing basis (per linear foot / per element / flat package), whether lights are
leased or owned by the customer, the actual fastening method used, and confirmation that
insurance coverage for roof-height work has been verified. The page's own internal note
previously said *"do not publish until insurance coverage is verified"* — this was removed from
customer-facing content in Phase 1 after you confirmed indexing it, but the insurance question
itself was never actually answered, only de-published from the page. Recommend confirming this
explicitly, given it's work at height on a customer's roof.

## Completed project records (`astro/src/data/projects.js`)

These four case-study pages already correctly hide any field that's purely a placeholder (the
page template filters out any `facts`/`work`/`before` value that's *entirely* bracketed text, so
none of this reaches production HTML) — but the underlying facts are still unconfirmed:

| Project | Missing fact |
|---|---|
| Paver Driveway & Walkway, New Cumberland | Year completed; base preparation, excavation depth and bedding used |
| Pool Patio Rebuild, Mechanicsburg | Year completed; whether the base was rebuilt and what was used |
| Paver Walkway & Entry Steps, New Cumberland | Year completed; step construction (block, cap, base used) |
| Patio, Retaining Wall & Fire Pit, Mechanicsburg | Year completed; starting condition of the yard before work began; wall base, drainage and reinforcement used |

## Legal pages — not fabricated, need real drafting

No privacy policy or terms-and-conditions content exists anywhere in this repository's git
history. The previous site's `/privacy-policy` and `/terms-and-conditions` URLs are 404 today and
were **not** redirected to a fabricated replacement or to the homepage — per instruction, inventing
legal text is worse than a clean 404. Given the site now runs Google Tag Manager, Google Analytics
and Google Ads tracking, a real privacy policy (disclosing that tracking) is worth prioritizing —
this is a genuine compliance gap, not just an SEO one. Recommend having an actual privacy
policy and terms page drafted and approved (a lawyer or a standard generator reviewed by one),
then publishing them at `/privacy-policy/` and `/terms-and-conditions/`.

## Other open items (carried over from earlier phases, still unresolved)

- **314 Market Street publication**: still not published anywhere on the site or in schema.
  Needs confirmation of the Google Business Profile's address-visibility setting before publishing
  it anywhere public.
- **Business hours**: never published; Phase 3 noted conflicting hours reported elsewhere. Still
  unreconciled — recommend omitting hours (current state) until a single verified set exists.
- **Rebrand** (Alejandro's Landscaping → Alejandro's Landscapes): not activated, per instruction.
- **GTM/GA4/Ads account-side configuration**: this correction phase could only verify what's
  observable from outside (one GTM container, `GTM-KD3M838Z`, no duplicate tags detected in a
  single page load). Whether a `generate_lead`-equivalent event exists, fires once per successful
  submission (not on refresh/retry), and is wired to the right Google Ads conversion action can
  only be confirmed by logging into the GTM/GA4/Ads dashboards directly.
- **Estimate form delivery**: Netlify Forms detection markup (`netlify="true"`, hidden
  `form-name`, honeypot field) is present and correctly configured in source. Whether a submission
  actually reaches an email inbox has still not been confirmed with a real, authorized test
  submission — not done in any phase so far, per the standing instruction against submitting
  fabricated leads.
