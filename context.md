# Project Context: Megan-Copeland.github.io

## Overview
Personal professional website for Megan Copeland, Ph.D. — a technical writer at Universal Diagnostics (IVD) since October 2026, with a Biology PhD from Texas A&M (May 2026). The site is positioned as scientific/technical writing + editing, backed by the genomics research record. Built with a BootstrapMade "Personal" template, heavily modified for scrollable layout.

## Current State (December 2026 — career-change update)
The site has been converted from a single-section-at-a-time layout to a fully scrollable page. All sections are visible in sequence and the nav bar links also work for jumping directly to sections.

### Layout
- **Header/Hero**: Full-viewport intro with name, tagline, and nav. Collapses to a sticky compact bar when user scrolls past it.
- **Spacer div** (`#header-spacer`): Dynamically sized by JS to prevent content jump when header becomes fixed.
- **Sections flow**: About → Research → Experience → Education/CV → Teaching → Contact. Nav link order matches DOM order (fixed Aug 2026 — the nav had listed CV last while the section sat before Teaching).

### Section Details
- **About**: Bio, headshot, contact details. Heading reads "Technical Writer | Universal Diagnostics". Bio opens with the current role, then the PhD/Blackmon Lab background, then editing and peer review. Location: Waco, TX.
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

## Remaining / Future Improvements
- Replace Google Doc CV link with a hosted PDF — the linked Google Doc is still the academic CV and does not reflect the Universal Diagnostics role
- Consider adding Leadership & Outreach section
- Update the bioRxiv preprint entry to the journal version once accepted
- The Research section subtitle still reads "Current projects by stage"; consider softening now that the in-prep work is from the PhD
- Consider a writing-samples section (IFUs/protocols are likely confidential, but published pieces and JEI work are showable)
