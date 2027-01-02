# Project Context: Megan-Copeland.github.io

## Overview
Personal professional website for Megan Copeland, Ph.D. — a technical writer at Universal Diagnostics (IVD) since October 2026, with a Biology PhD from Texas A&M (May 2026). The site is positioned as scientific/technical writing + editing, backed by the genomics research record. Built with a BootstrapMade "Personal" template, heavily modified for scrollable layout.

## Current State (December 2026 — career-change update)
The site has been converted from a single-section-at-a-time layout to a fully scrollable page. All sections are visible in sequence and the nav bar links also work for jumping directly to sections.

### Layout
- **Header/Hero**: Full-viewport intro with name, tagline, and nav. Collapses to a sticky compact bar when user scrolls past it.
- **Spacer div** (`#header-spacer`): Dynamically sized by JS to prevent content jump when header becomes fixed.
- **Sections flow**: About → Research → Experience → Education/CV → Teaching → Projects → Contact. Nav link order matches DOM order (fixed Aug 2026 — the nav had listed CV last while the section sat before Teaching).

### Section Details
- **About**: Bio, photo carousel, contact details. Heading reads "Technical Writer | Universal Diagnostics". Bio opens with the current role, then the PhD/Blackmon Lab background, then editing and peer review. Location: Waco, TX.
- **Research**: Stacked-row layout (full-width sections) — Published, then In Preparation. The "Under Review" heading was removed in Aug 2026 when it became empty; re-add it if a manuscript goes back out. Each project listed with title, authors, and description. Published items link to journals. "Dismantling the Paradigms of Chromosomal Stasis" (retitled Dec 2026 to match the resume; was "Rates of Chromosome Number Evolution Across Eukaryotes") is listed first under Published as a bioRxiv preprint (marked "(preprint)") — swap the link when the peer-reviewed version lands. Thyroid Regulation in Teleost Fish (Eales, Copeland, MacKenzie) is listed under Published with a link to *General and Comparative Endocrinology* (ScienceDirect).
- **Experience**: Two-column, writing-first as of Dec 2026 — left is "Writing, Editing & Industry" (Technical Writer at Universal Diagnostics, JEI Assistant Copy Editor, GSA Peer Reviewer 2025–2026, Invited Speaker); right is "Research & Academic" (Graduate Research Assistant 2022–2026, Forensic Casework, Operation ID). The columns were swapped so the current career shows first.
- **Teaching & Mentorship**: Research mentees (6 named students with topics) and TA history
- **Education/CV**: Education, skills (technical/regulatory writing and editing lead the list as of Dec 2026, then science and tools), awards. Links to Google Doc. Section `id` is still `#cv`; only the display label changed.
- **Contact**: Location, email, website, social links (GitHub, LinkedIn, Google Scholar, ORCID). The ORCID icon is an inline SVG (Bootstrap Icons has no ORCID glyph) using `fill="currentColor"` so it inherits the white → green hover of the other icons.

### Key Technical Changes
- CSS: Sections changed from `position: absolute; opacity: 0` to `position: relative; opacity: 1`
- CSS: Added `scroll-behavior: smooth; scroll-padding-top: 100px` to html
- CSS: Header hero reduced from 160vh to 100vh
- JS: Replaced show/hide toggle with scroll listener + spacer for sticky header transition
- JS: Added scroll-spy for active nav highlighting
- Removed unused portfolio-details.html (replaced with redirect)

## Files Modified
- `index.html` — all content changes
- `assets/css/style.css` — scrollable layout CSS; background-image overlay
- `assets/js/main.js` — scroll-based navigation JS
- `assets/js/carousel.js` — About-section photo carousel (standalone on purpose)
- `portfolio-details.html` — replaced with redirect to index.html
- `context.md` — this file

## August 2026 Changes
- About: "Ph.D. Candidate | Texas A&M University" → "Ph.D., Biology | Open to Opportunities"; bio rewritten in past tense with a line about seeking positions
- Research: "Rates of Chromosome Number Evolution Across Eukaryotes" moved In Prep → Published (bioRxiv preprint, linked)
- Research: "Trait Atomization in Line Cross Analyses" moved Under Review → In Preparation; empty "Under Review" heading removed
- CV: PhD dates "2022 – 2026 (expected May)" → "2022 – 2026"
- Experience: "Ph.D. Candidate & Research Assistant, 2022 – Present" → "Doctoral Researcher & Research Assistant, 2022 – 2026"; description moved to past tense
- (Megan then hand-edited the About bio and several titles/descriptions — that wording is hers, leave it alone)
- Nav: "CV" → "Education/CV", moved from last position to between Experience and Teaching so nav order matches section order
- ORCID iD 0009-0005-1397-6867 confirmed and linked — as a bullet in the About contact list and as an inline-SVG icon in the Contact social row

## December 2026 Changes (career change → technical writing)
- Header tagline: "Bioinformatics | Genomics | Genetics | Computational & Evolutionary Biology" → "Scientific & Technical Writing | Genomics | Publications & Editing" (blended, per Megan's choice — not a full switch to the resume's "Scientific & Technical Writer | Publications | Editing")
- `<meta>` description and keywords updated to match the new positioning
- About: heading → "Technical Writer | Universal Diagnostics"; bio restructured to lead with the current role; GSA line changed from "participated in" to "completed"
- Location: "Texas" → "Waco, TX" in both the About list and the Contact info-box
- Experience: columns swapped (writing/industry left, research right); added Technical Writer — Universal Diagnostics (2026 – Present); "Doctoral Researcher & Research Assistant" → "Graduate Research Assistant" to match the resume, plus the 20-person/63,000-record literature synthesis line; GSA Peer Reviewer "2025 – Present" → "2025 – 2026" and moved to past tense
- Research: bioRxiv preprint retitled to "Dismantling the Paradigms of Chromosomal Stasis" (same link)
- Background image (`assets/img/bg1.jpg`, chromosomes + skull): kept, but dimmed with a 50% dark overlay in `body::before` in style.css so the name, tagline and nav read clearly over it. The image file is untouched — adjust or delete the `linear-gradient` layer to change or undo. Bumped the style.css cache-buster to `?v=6` in index.html.
- Skills: added technical/regulatory writing, editing & review, scientific communication, and a Tools row (Word/Excel/PowerPoint, Adobe Acrobat, QT9, Confluence, Editorial Manager, ScholarOne); added RMarkdown

## January 2027 Changes (ported from the Google Sites portfolio)
Megan has a second, unpublished portfolio at Google Sites (personal Google account,
site id 1XuhEbzxZP4woXGq4R-FyKWZoubb-1jsb, "Portfolio"). Three things were ported here:

- **About carousel**: the single headshot became a 5-slide carousel (`.mc-carousel` in
  index.html). Arrows appear on hover, dots below, auto-advance every 6s, pauses on
  hover/focus, honours `prefers-reduced-motion`, wraps at both ends, arrow-key support.
  A slide whose image 404s removes itself and its dot, so missing files degrade cleanly.
  Add or remove a photo by adding/removing a `.mc-slide` **and** its matching `.mc-dot`.
- **Publications as cards**: the four papers with plain-language summaries are now
  `.pub-card` blocks (figure left, summary right, "Read the paper" link). The M.A. thesis
  and the In Preparation items stay as plain `.resume-item` entries. Summary text was
  adapted from the Google Site.
- **Projects section** (`#projects`, nav label "Projects"): sits between Research and
  Experience, holding the USBC Toys for Tots poster and the faculty network diagram.

Also: the bioRxiv preprint link was updated v1 → **v2** (the Google Site had the newer one).

### carousel.js is a separate file on purpose
The carousel lives in `assets/js/carousel.js`, not `main.js`. An uncaught error anywhere
in a script aborts the remainder of **that file** — `main.js` calls `new Swiper(...)` and
GLightbox, so if a vendor library ever fails to load, everything after that point in
main.js silently stops running. A separate file is immune to that. (Found the hard way:
the carousel was initially appended to main.js and was dead in testing.)

### Images (as wired up, January 2027)
Megan supplied her own originals rather than the placeholder filenames, so index.html
points at her names directly. Note the spaces in some filenames are URL-encoded as `%20`
in the `src` attributes — rename the files if you ever want that tidied.

| Slot | File(s) |
|---|---|
| About carousel (5 slides) | `carousel-1.jpg` … `carousel-5.jpg` (web-sized copies of `me.jpg`, `IMG_6786`, `IMG_6516`, `IMG_3804`, `IMG_5773`, `IMG_6248`) |
| Chromosomal stasis preprint | `karyotype rates.gif`, `karyotype records.gif` |
| Southern pine beetle | `circos.png`, `stevens elements.png` |
| DirectRepeatR | `SSA Pathway.gif`, `Null empirical drs.gif` |
| Thyroid review | `dio1_dio2.jpg`, `dio3.jpg`, `THSB.jpg`, `TSHR.jpg` (2 x 2 via `.pub-figure.is-grid`) |
| Projects | `project-toysfortots.png`, `project-network.png`, `project-lotr-map.jpg` |

`me.jpg` and `IMG_6248.jpg` turned out to be the *same photograph* (mean pixel difference
0.69/255 — JPEG re-encoding noise only; they differ as files because one was already in the
repo and one came fresh off the phone). `IMG_6248` / `carousel-6.jpg` was dropped from the
carousel in Jan 2027. The file is still in `assets/img/` but unreferenced — safe to delete.

### Carousel frame — blurred fill, no cropping
The frame is locked to `aspect-ratio: 4 / 3`. The photos mix portrait and landscape, and
cropping them to fit was rejected (it cut the certificate out of the award photo). Instead
each slide shows the whole image with `object-fit: contain` over a `::before` layer holding
a blurred, darkened copy of the same photo at `cover` size — so the frame is filled, nothing
is cut, and there are no dead bars.

Each slide supplies its own backdrop via an inline `--bg` custom property in index.html that
must match that slide's `<img src>`. **If you add or swap a photo, update both.** To revert
to cropping, delete the `.mc-slide::before` rule and set `object-fit: cover`.

### Image optimization
Originals were 16.6 MB total (phone photos up to 4.6 MB). Web copies are capped at 1600px on
the long edge, JPEG q82, progressive, EXIF rotation baked in and metadata stripped: 3.2 MB
total. The original `IMG_*.jpg` files are still in `assets/img/` and are no longer referenced
— safe to delete in Finder.

Note: macOS screenshot filenames contain a narrow no-break space (U+202F) before AM/PM, which
breaks plain-text path matching. The two project screenshots were renamed on import.

### Publication card layout
Summary first, figures in a full-width row underneath (`.pub-body { order: 1 }`,
`.pub-figure { order: 2 }`). The figures were originally in a narrow 280px side column,
which made dense phylogenies and circos plots unreadable and left a large empty gap beside
them, since the figure column ran much taller than the text.

## Layout pass (January 2027) — alignment and dead space
Measured, not eyeballed. Before → after, at a 1400px viewport:

- **About**: the carousel left ~336px of empty column beside the much taller bio. The contact
  list (email / location / website / ORCID) moved out of the bio column to sit under the
  carousel (`ul.about-contact`). Column content heights are now 457 vs 447 — effectively level.
- **Projects intro**: had `max-width: 820px` inside a 1320px container, stopping ~500px short
  of the right margin. Max-width removed; it now runs flush with the cards.
- **Project cards → rows** (revised Jan 2027): first tried a fixed-height figure frame so the
  three cards lined up side by side, but with very different image shapes (portrait poster,
  2.3:1 network diagram, landscape wood slab) any shared frame left empty bands — 203px wasted
  inside the diagram's frame at three-across. The section is now **one project per row**
  (`.project-rows` / `.project-row`), image beside text.

  Because rows are independent, nothing has to line up between them. Each figure is set to the
  same **height** (300px) and takes whatever width that implies, so the rows share a rhythm
  with zero wasted space inside any figure. The text is vertically centred against the image,
  since it is usually shorter. Below 991px the row stacks and the image goes full width.

- **Education/CV**: Education alone left ~390px of gap beside Skills + Awards. Awards moved to
  the left column under Education; imbalance 435 → 223.

Remaining imbalances are content-driven rather than layout bugs: Experience is 936 vs 699
(four entries on the left, three on the right) and Education/CV is 838 vs 615. Evening those
out would mean moving entries between unrelated headings.

## January 2027 — section order
Misc. Projects moved from between Research and Experience to sit immediately **before
Contact**, so the page runs: About → Research → Experience → Education/CV → Teaching →
Projects → Contact. The nav link moved with it — nav order must always match DOM order, since
the scroll-spy in main.js keys off `href` and the two drifting apart is what was wrong back in
Aug 2026.

Known pre-existing quirk, not introduced by that move: the **Contact** nav item never
highlights. Contact is the last and shortest section, so `section.offsetTop - 120` sits past
the maximum scroll position and the scroll-spy can never reach it. Every other section
highlights correctly. Fixing it would mean special-casing the final section (e.g. activating
the last nav link once `scrollY + innerHeight >= document.body.scrollHeight - 2`).

## January 2027 — abstracts added to Research
Plain-language summaries added to the entries that had none. Source text came from Megan's own
abstracts.

- **Forensic case report** (published): full summary including findings — MNI of one, likely
  male, mixed European/Asian skeletal characteristics, 25–35 years, 5'1"–5'6".
- **In Preparation entries**: summaries deliberately stop before the results. Megan asked for
  background, question and approach only, since the work is unpublished. If you extend these,
  keep results out until each paper is public.
- **New In Preparation entry**: "Phylogenetic Distribution and Biological Trends Associated
  with Alternative Forms of Meiosis" (the achiasmy dataset). **No author list** — authorship is
  still to be determined and Megan is a middle author, so none was invented. Add it when known.
- **Selfing paper descriptor corrected**: the site read "Self-compatibility weakens barriers to
  karyotypic change and increases the rate of chromosome evolution in angiosperms", which
  asserts a positive result the abstract explicitly contradicts ("transitions to
  self-compatibility do not uniformly accelerate chromosome number evolution across
  angiosperms"). Replaced with a neutral line: "Mating system and the tempo of chromosome
  number evolution in angiosperms."

## Remaining / Future Improvements
- Replace Google Doc CV link with a hosted PDF — the linked Google Doc is still the academic CV and does not reflect the Universal Diagnostics role
- Consider adding Leadership & Outreach section
- Add the author list to the alternative-forms-of-meiosis entry once it is settled
- Update the bioRxiv preprint entry to the journal version once accepted
- The Research section subtitle still reads "Current projects by stage"; consider softening now that the in-prep work is from the PhD
- Consider a writing-samples section (IFUs/protocols are likely confidential, but published pieces and JEI work are showable)
- Add `project-toysfortots.png` and `project-network.png`; they are the only images still missing
- Decide what happens to the Google Sites portfolio now that its best parts are here — it is
  still unpublished, still says "academic publishing", and has no Universal Diagnostics role
- The Google Site's blog posts (All Things Science, The Ph.D. Path) have no home here yet;
  they are the strongest writing samples on either site
- Typos found on the Google Site and not yet fixed there: "there findings" / an unfinished
  sentence ("but I never felt.") on About; "this questions" and "grad school school" on
  The Ph.D. Path; "a astounding" on All Things Science; a sentence fragment starting
  "DirectRepeateR, an open-source R package". Also the package is spelled DirectRepeatR here
  and DirectRepeateR on the Google Site and resume
