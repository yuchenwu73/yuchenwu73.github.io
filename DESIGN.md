# Design

## Source of truth
Active, 2026-12-20. Covers the English and Chinese homepage at / and /zh/. The starting point is Git commit 298929c. Evidence includes both HTML pages, contents/*.md, static/assets/profile.jpg, the EOMentor and GeoBox-R1 project pages and the existing mobile and citation controls. The standalone project pages own their figures and remain independent.

## Brand
Yuchen Wu, a computer vision researcher at UESTC. Use his name, mountain portrait, affiliations, real overhead imagery and published project links. Avoid generic campus headlines, generated results and inflated claims.

## Product goals
Let readers identify the researcher and find a paper or contact in a few seconds. Keep published work distinct from submissions. The homepage is not a replacement for project pages or a downloadable slide deck.

## Personas and jobs
Researchers check methods, author order, status and citations. Prospective collaborators look for a short introduction, interests and contact options. Visitors on phones need legible figures and concise navigation.

## Information architecture
Profile and contact → publications → preprints → projects → education and interests → competitions and awards. Retain publication and project anchors and language routes. Use /eomentor/ and /geobox-r1/ for full methods.

## Design principles
Pair each paper with its figure and resources, as on [Jon Barron’s page](https://jonbarron.info/). Keep contact links near the name, as on [Sanja Fidler’s page](https://www.cs.toronto.edu/~fidler/). Start with one sentence naming the degree and university. Follow with the research question and two projects. Give the advisor and administrative role a separate closing sentence. Show the publication list directly after the profile. Keep the title and venue ahead of the figure on small screens.

## Visual language
Ink text, blue interactive elements, white canvas, cool pale blue figure areas. A mountain mark and contour lines connect field imagery to the portrait. Reserve the serif display face for the bilingual name. Use the system sans-serif family for section headings and body copy, with semibold section headings. Treat both names as one heading. Balance their visual height across scripts, placing the current language first and stacking them on phones. Use native CJK faces and tune line breaks separately. Use a panoramic alpine engraving as masthead artwork, a round portrait with a surveying ring, blue typographic accents and a compact author legend on the publication heading line. Leave the text area almost white. Keep corners modest and dividers thin. Avoid gradients on text and heavy shadows.

## Components
static/css/main.css owns tokens. Shared site header, language link, personal introduction, contact row, linked paper titles, figure viewer, education timeline, compact honors list, citation dialog and footer. Keep local artwork and route-specific text. Use the original overview or architecture diagram for every publication, preprint and project. Fit the whole figure and open that same image in the viewer. Preserve citation details, article status, original attribution and paper URLs. Avoid remote image badges for essential controls.

## Accessibility
Target WCAG 2.2 AA. Use keyboard-operable menus, labelled controls, visible focus, ordered headings, alt text, native dialogs, no autoplay and reduced-motion support. Give interactive controls room on touch devices.

## Responsive behavior
Use a constrained reading width on desktops, a collapsible navigation on tablets, and stack each paper’s figure and citation on phones. Keep name and portrait together on smaller screens. Fit 320 CSS pixels without horizontal scrolling.

## Interaction states
Keep the profile and contact links readable without JavaScript. Language changes retain the visible section. When competition and award headings share a row, preserve the selected destination. Failed section requests provide a retry. Use the latest valid same-origin modification date, hiding it when unavailable. Calendar year and release date are independent and use Beijing time. Keep manual selection if clipboard access fails.

## Content voice
Short first-person descriptions in the reader’s language. Preserve names, author order, venues, submission status, award dates and original resource links. Do not infer acceptance from a file name. Link official institution names. Keep degrees and dates as text, use secondary styling for departments and pair each research interest with one project. Identify the advisor’s school separately from the student’s degree program. List the years of repeat awards together. Keep different honors in separate entries. Omit percentiles and cohort counts throughout the homepage. Give the highest distinction names more emphasis than dates or awarding organizations.

## Implementation constraints
Static GitHub Pages, local Markdown reader, no new dependencies. Inspect English and Chinese at desktop and mobile widths, verify citations, local assets, language switching, the background anchor and figure dialogs. Check that Escape restores focus to the initiating control. Do not push from preview work.

## Artwork and reference figures
The panorama is decorative artwork generated with the built-in image tool. It is not a geographic dataset or evidence from a paper. The portrait is the original profile.jpg. All research previews below are drawn from material already in the project. Each image link retains its full figure.

| Item | Preview source |
| --- | --- |
| UrbanEagle-4K | Original Figure 3, the task and event overview |
| APCR-YOLOv8 | Original APCR-YOLOv8 architecture diagram |
| DeepLabV3+ | Original DeepLabV3+ segmentation overview |
| EOMentor | Look2Box method overview |
| GeoBox-R1 | Original two-stage pipeline diagram |
| Risk-controlled adaptation | Original adaptation framework diagram |
| LRS-DETR | Original project diagram |

## Project identity

Use project SVG marks only as browser favicons. Keep both project headings text-only. EOMentor uses the observation eye in `eomentor/assets/mark.svg`. GeoBox-R1 uses the framed cube in `geobox-r1/static/images/mark.svg`. Resource links use the PDF and GitHub icons bundled with the project and the [official Hugging Face mark](https://huggingface.co/brand). Present EOMentor in paper order, with the full motivation figure followed by EarthCues, Look2Box and results. Keep each figure visible before its explanation. Only show resources with a working destination. Keep review PDFs out of the site.

## Open questions
None for this revision. Omit CV and presentation links.
