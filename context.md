# Project Context: Megan-Copeland.github.io

## Overview
Personal academic/professional website for Megan Copeland, who earned her Biology PhD at Texas A&M University in May 2026 and is currently open to opportunities in genomics, bioinformatics, and computational biology. Built with a BootstrapMade "Personal" template, heavily modified for scrollable layout.

## Current State (August 2026 — post-graduation update)
The site has been converted from a single-section-at-a-time layout to a fully scrollable page. All sections are visible in sequence and the nav bar links also work for jumping directly to sections.

### Layout
- **Header/Hero**: Full-viewport intro with name, tagline, and nav. Collapses to a sticky compact bar when user scrolls past it.
- **Spacer div** (`#header-spacer`): Dynamically sized by JS to prevent content jump when header becomes fixed.
- **Sections flow**: About → Research → Experience → Teaching → CV → Contact

### Section Details
- **About**: Bio, headshot, contact details. Heading reads "Ph.D., Biology | Open to Opportunities"; bio is in past tense re: the PhD and notes she is seeking positions.
- **Research**: Stacked-row layout (full-width sections) — Published, then In Preparation. The "Under Review" heading was removed in Aug 2026 when it became empty; re-add it if a manuscript goes back out. Each project listed with title, authors, and description. Published items link to journals. Rates of Chromosome Number Evolution Across Eukaryotes is listed first under Published as a bioRxiv preprint (marked "(preprint)") — swap the link when the peer-reviewed version lands. Thyroid Regulation in Teleost Fish (Eales, Copeland, MacKenzie) is listed under Published with a link to *General and Comparative Endocrinology* (ScienceDirect).
- **Experience**: Two-column — Research positions (Doctoral Researcher/RA 2022–2026, Forensic Casework, Operation ID) and Scientific Writing & Publishing (JEI Copy Editor, GSA Peer Reviewer, Invited Speaker)
- **Teaching & Mentorship**: Research mentees (6 named students with topics) and TA history
- **CV**: Education, skills (including scientific writing category), awards. Links to Google Doc.
- **Contact**: Location, email, website, social links (GitHub, LinkedIn, Google Scholar, ORCID)

### Key Technical Changes
- CSS: Sections changed from `position: absolute; opacity: 0` to `position: relative; opacity: 1`
- CSS: Added `scroll-behavior: smooth; scroll-padding-top: 100px` to html
- CSS: Header hero reduced from 160vh to 100vh
- JS: Replaced show/hide toggle with scroll listener + spacer for sticky header transition
- JS: Added scroll-spy for active nav highlighting
- Removed unused portfolio-details.html (replaced with redirect)

## Files Modified
- `index.html` — all content changes
- `assets/css/style.css` — scrollable layout CSS
- `assets/js/main.js` — scroll-based navigation JS
- `portfolio-details.html` — replaced with redirect to index.html
- `context.md` — this file

## August 2026 Changes
- About: "Ph.D. Candidate | Texas A&M University" → "Ph.D., Biology | Open to Opportunities"; bio rewritten in past tense with a line about seeking positions
- Research: "Rates of Chromosome Number Evolution Across Eukaryotes" moved In Prep → Published (bioRxiv preprint, linked)
- Research: "Trait Atomization in Line Cross Analyses" moved Under Review → In Preparation; empty "Under Review" heading removed
- CV: PhD dates "2022 – 2026 (expected May)" → "2022 – 2026"
- Experience: "Ph.D. Candidate & Research Assistant, 2022 – Present" → "Doctoral Researcher & Research Assistant, 2022 – 2026"; description moved to past tense

## Remaining / Future Improvements
- Replace Google Doc CV link with a hosted PDF (and make sure the CV itself reflects the conferred degree)
- Consider adding Leadership & Outreach section
- ORCID iD: 0009-0005-1397-6867 (placeholder — confirm correct); not currently linked in the Contact social icons despite the note above
- Update the bioRxiv preprint entry to the journal version once accepted
