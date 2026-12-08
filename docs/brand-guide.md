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
- Paid offers have their own names (Metabolic Strength Access, Metabolic Guidance).
  **Open:** where each name appears on the public site, and a single page that
  shows the ladder of what is free and what costs money.

## Positioning

- Current line: "Build a routine. See your progress." (`brandTagline`).
- **Open:** the audience to lead with (general strength and habits, or people
  managing prediabetes or diabetes) and the one sentence that says why Phool Gobhi
  differs from other fitness apps. Homepage, About and How it works should say the
  same thing once this is decided.

## Voice (observed in the best existing copy)

- Warm, direct and a little funny, as Gobhi. Examples: "Thali in, data out",
  "Lift. Log. Repeat.", "argue with Gobhi about broccoli".
- Plain language, short sentences, Indian foods and places by name.
- Health claims stay careful: we do not diagnose, do not promise outcomes, and
  point people to their doctor. Keep the existing "companion, not a doctor" wording.
- Be careful with word play on a person's condition (for example sugar puns) on
  pages for people managing diabetes. **Open:** whether to bring back "No
  sugar-coating", which was flagged as a tone risk in the brand audit.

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
