# Phool Gobhi brand guide (working draft)

This records what the website does today, so pages stay consistent. Items marked
**Open** are product decisions that have not been made. Do not treat them as settled.

## Single source of truth

- `lib/brand.ts` holds the tagline, description, logo path and social URLs. Import
  from it; do not retype them in pages.
- Canonical mascot and logo: `/gobhi/gobhi.png`. `public/broc-mascot.png` and
  `public/broc-logo.png` are older marks that remain only so previously published
  links and schema keep working. Do not use them in new work.

## Name and naming

- Write "Phool Gobhi". The mascot is **Gobhi**. Never use the retired "jim" name.
- Tab and share titles use a pipe: `Page title | Phool Gobhi` (not `·` or `—`).
- Offer ladder (shown on `/pricing`): free journeys; Metabolic Guidance (30 and 90
  days, prediabetes and type 2 diabetes); gym network membership (Gurugram); wellness
  plans and add-ons. Prices come from `Subscription Plans/` in the repos folder. Do
  not publish a price that is not recorded there. ₹20,000 is the 90-day list price;
  ₹13,000 is the launch price (decided 5 Dec 2026).

## Positioning (decided 8 Dec 2026)

- **Audience:** people managing prediabetes and type 2 diabetes, especially people
  who already know their numbers (`brandAudience`). Other journeys stay, as
  secondary entry points.
- **Line:** "Get healthier. See what changed." (`brandTagline`). The promise is
  honest: we show the change (dated HbA1c results over 90 days), we do not promise
  the result.
- **Claims:** trends and next steps. Never diagnosis, prediction of disease,
  treatment or cure. Keep "companion, not a doctor".
- **Clinical partner:** none yet. Copy must not imply Phool Gobhi's own clinicians.

## Voice (observed in the best existing copy)

- Warm, direct and a little funny, as Gobhi, and built around real worries rather
  than features. Pattern: quote the worry, answer it plainly. Examples: "Do I have
  to give up roti?", "Missed Wednesday? Try Friday.", "Thali in, data out",
  "argue with Gobhi about broccoli".
- Never joke about the condition itself. Joke about the situation (the report you
  do not understand, the third missed day), not the diagnosis.
- Plain language, short sentences, Indian foods and places by name.
- Health claims stay careful: we do not diagnose, do not promise outcomes, and
  point people to their doctor. Keep the existing "companion, not a doctor" wording.
- No sugar puns. "No sugar-coating" stays retired.

## Visual systems

Three styles coexist today:

| Where | Look |
| --- | --- |
| Homepage, journeys (`.health-journeys`) | Work Sans, custom `hj-*` CSS, 3D Gobhi |
| Report story (`/story`) | `rs-*` styles on the same Work Sans base |
| Older pages (About, How it works, Partnerships, Careers, Contact, blog) | Geist and Bebas Neue, sticker and poster styling, emoji badges |

**Open:** pick one and migrate the others.

## Share cards

- Home and each journey have a generated 1200x630 PNG (`opengraph-image.tsx`).
  Do not use `.webp` posters as share images. Set images through
  `shareMetadata()` in `lib/share-metadata.ts`.

## Measuring marketing

- Use `trackCta('<area>_<action>')` for clicks (event `cta_clicked`). In server
  components use `<TrackedLink cta="...">`.
- Current CTA names: `journey_card_<theme>`, `home_find_journey`, `home_see_app`,
  `home_interactive_tour`, `home_reviews`, `diabetes_upload_report_top|bottom`,
  `diabetes_plan_<30|90>_ask`, `diabetes_request_call`, `whatsapp_journey_footer`,
  `whatsapp_book_call`, `whatsapp_upload_report`, `get_app_header_desktop|mobile`,
  plus the store buttons.
- Keep new names in this list.
