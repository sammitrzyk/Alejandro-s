# Geographic project coverage report (Phase 6)

Internal tracking document. Not part of the website build (not under `astro/public` or
`astro/src/pages`) — kept at the repo root alongside `OWNER-VERIFICATION-NEEDED.md` and
`VERIFY-LIST.md`, and excluded from deploy the same way they are.

Source of truth for all project→town facts below is `astro/src/data/projects.js`
(`PROJECT_STUDIES` + `PROJECT_CARDS`). No new facts were invented to produce this report —
where a photo has no verified town, it's listed as unverified rather than guessed.

---

## 1. Verified project coverage by town

Only 6 of 48 service-area towns currently have any site-verified completed-project photography.
The other 42 are "nearby work" pages by design — this is a real content gap, not a bug, and
Section 3 below is the plan for closing it with real information rather than filler.

| Town | Full case studies (`PROJECT_STUDIES`) | Gallery cards (`PROJECT_CARDS`) | Total verified photos | Status |
|---|---|---|---|---|
| New Cumberland, PA | 2 (paver driveway/walkway; paver walkway & steps) | 4 (stone-edge-bed, layered perennials, Bridge Street Dental, Family Physician Associates) | 6 | Home base — strongest coverage |
| Mechanicsburg, PA | 2 (pool patio rebuild; patio/wall/fire pit) | 3 (firepit & seat wall, bed edging & mulch, river rock) | 5 | Strong coverage |
| Camp Hill, PA | 0 | 2 (azalea/flagstone bed, island bed/fieldstone) | 2 | Partial — landscaping only, no hardscape project yet |
| Enola, PA | 0 | 1 (raised patio & lit steps) | 1 | Minimal |
| Colonial Park, PA | 0 | 1 (Geigle Funeral Home, commercial) | 1 | Commercial only |
| Dillsburg, PA | 0 | 1 (MeadowView Dental, commercial) | 1 | Commercial only |
| **All other 42 towns** | 0 | 0 | 0 | No verified local project — page runs on honest "recent work from nearby towns" framing |

## 2. Priority-town internal link counts

Counts below are incoming internal links to each town's `/service-areas/<slug>/` page from
elsewhere on the site, as given in the Phase 6 brief, with this session's additions noted.

| Town | Links before this phase | Change made this phase | Links after |
|---|---|---|---|
| New Cumberland | 6 | homepage "where we work" paragraph (already counted) | 6 |
| Mechanicsburg | 6 | — | 6 |
| Camp Hill | 2 | — | 2 |
| Lower Allen Township | 1 | +1 (homepage "where we work" paragraph) | 2 |
| Harrisburg | 1 | +1 (homepage "where we work" paragraph) | 2 |
| Hershey | 1 | +1 (homepage "where we work" paragraph) | 2 |
| Lemoyne | 1 | — | 1 |
| Enola | 1 | — | 1 |
| Dillsburg | 1 | — | 1 |
| Carlisle | 1 | — | 1 |

The three links added this phase came from converting plain-text town names already mentioned in
the homepage's "Landscaping across the West Shore" section into real links to their town pages —
no layout or copy change beyond that. Lemoyne, Enola, Dillsburg and Carlisle were left alone: the
brief's own list of homepage-mentioned towns didn't include them by name, and adding links to towns
not actually discussed in that paragraph would mean inserting them artificially rather than linking
existing mentions.

## 3. Why a more elaborate "selection algorithm" wasn't built

The brief asks for town pages to prioritize verified-local → nearby → regional project display.
The existing `townProjects()` helper in `towns.js` already does exactly that (it filters
`PROJECT_STUDIES`/`PROJECT_CARDS` by exact town match first). The reason it doesn't look more
sophisticated is that there's almost nothing to be sophisticated *about*: only 6 towns have any
verified project, so 42 of 48 town pages necessarily fall through to the same "nearby work" set
regardless of how clever the selection logic is. Building a bigger ranking system wouldn't surface
different projects — it would just add code around the same 10 photos. The honest fix for this is
more verified projects (Section 4), not more selection logic.

## 4. Unclassified / orphaned project photography

42 image files exist under `astro/public/photos/` that are not referenced anywhere in
`projects.js`, `services.js`, `towns.js`, or any page. These fall into two groups:

**Group A — additional photography of already-documented projects** (same business/project
already in `projects.js`, just more angles or in-progress shots not currently used):
- `walk/walk-base-crop.jpg`, `walk/walk-border-progress.jpg`, `walk/walk-pavers-down.jpg`,
  `walk/walk-stone-base.jpg`, `walk/walk2-after.jpg`, `walk/walk2-before.jpg`,
  `walk/walk2-wide.jpg` — New Cumberland walkway project, additional angles/progress shots.
- `rw/IMG_2713.jpg`, `rw/IMG_2720.jpg`, `rw/IMG_2722.jpg`, `rw/IMG_2727.jpg`,
  `rw-block-wall.jpg`, `rw-construction.jpg` — Mechanicsburg retaining wall project, additional
  progress shots.
- `commercial/geigle-hero.jpg` — additional Geigle Funeral Home (Colonial Park) shot.
- `commercial/meadowview.jpg`, `commercial/commercial-lawn-striping-meadowview-dental-dillsburg-pa.jpg` —
  additional MeadowView Dental (Dillsburg) shots.
- `commercial/linglestown-mulch.jpg`, `commercial/linglestown-rock.jpg`,
  `commercial/commercial-landscaping-linglestown-family-dental-mulch-colonial-park-pa.jpg`,
  `commercial/commercial-landscaping-linglestown-family-dental-river-rock-colonial-park-pa.jpg` —
  these filenames claim "Linglestown Family Dental" is in Colonial Park, but this business is
  **not currently in `projects.js` at all** — see verification list, item 1.
- Misc. unused crops/alternates with no town info: `patio-before-concrete.jpg`,
  `patio-pergola-crop.jpg`, `patio-pergola-louvred.jpg`, `patio-pergola-web.png`,
  `patio-raised-steps-to-door.jpg`, `driveway-hero.jpg`, `drainage-trench-hero-z.jpg`,
  `drainage-trench-pipe-new-build.jpg`, `mower-commercial.jpg`, `cleanup/cleanup-trailer-equipment.jpg`,
  `cm/office-entrance.jpg`, `cm/office-lot-snow.jpg`, `cm/meadowview-dental.jpg`,
  `commercial/snow-hero-tall.jpg`, `commercial/snow-hero-wide.jpg`, `commercial/snow-hero3-wide.jpg`,
  `commercial/verizon-crew.jpg`, `commercial/commercial-snow-removal-plow-truck-night-central-pa.jpg`.
  No action needed on these unless the owner wants them added to an existing project's gallery.

**Group B — photos of commercial clients not yet in `projects.js` at all**, filenames implying a
town/client but with zero corroborating entry in the data:
- `commercial/commercial-landscaping-advanced-dental-partners-pa.jpg`,
  `commercial/advanced-dental-hero.jpg` — "Advanced Dental Partners," no town in filename.
- `commercial/commercial-landscaping-east-main-street-dental-harrisburg-pa.jpg` — East Main Street
  Dental, filename claims Harrisburg.
- `commercial/commercial-landscaping-sauve-family-dentistry-pa.jpg` — Sauve Family Dentistry, no
  town in filename.
- `commercial/commercial-landscaping-verizon-pa.jpg`, `commercial/verizon-crew.jpg` — Verizon, no
  town in filename.
- `commercial/bridge-street.jpg` — possibly an alternate shot of the already-documented Bridge
  Street Dental Center (New Cumberland), but could also be a different "Bridge Street" client —
  can't tell from the filename alone.

Group B is the real new-town opportunity (Harrisburg in particular — a priority town with only 2
internal links and zero verified projects), but none of it can be published without the owner
confirming it. See the verification list for the exact questions.

## 5. Advertising subdomains

`paver.alejandroslandscapes.com` and `tree.alejandroslandscapes.com` were not modified. Ownership
and purpose (landing pages for paid ad campaigns, a separate tool, etc.) were not confirmed in this
session, so no DNS, content, or redirect changes were made to either. Flagging again here per the
carried-over Phase 5 ask — this still needs the owner to confirm what these are before any work
touches them.

## 6. What this report does not claim

This report does not predict ranking impact, invent a lead-volume estimate, or assert that any
page is "done" from an SEO-authority standpoint. It documents what is actually verified, what
isn't, and where the real blocker (missing verified projects for 42 towns, 2 unconfirmed priority
links not added because they weren't mentioned in homepage copy) is — same as every prior phase's
reporting standard.
