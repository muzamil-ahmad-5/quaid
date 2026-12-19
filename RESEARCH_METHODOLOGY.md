# Research Methodology — QUAID ARCHIVE

**Project:** Quaid Archive — The Ultimate Digital Historical Museum of Quaid-e-Azam  
**Edition:** 150th Birth Anniversary (1876–2026)  
**Competition:** Coding Hawks — BUILD FOR QUAID  
**Creator:** Muzamil Ahmad  

## 1. Guiding Principles

Historical integrity is the primary pillar of Quaid Archive. Every content module was drafted against the following standards:

1. **Primary-Source Priority:** Official Government of Pakistan publications, legislative records (National Assembly of Pakistan), central bank archives (State Bank of Pakistan), institutional registers (Lincoln's Inn, Sindh Madressatul Islam), and primary correspondence collections (Quaid-i-Azam Papers / British Library IOR) take precedence over secondary blogs or quote aggregators.
2. **Zero Fabrication:** No speech transcript, quotation, document scan, archival date, or historical anecdote was invented. Where a full verbatim transcript lives at an external custodian (e.g. `na.gov.pk` or `sbp.org.pk`), the archive publishes verified excerpts clearly labeled as excerpts and links directly to the custodial source.
3. **Date Verification:** Frequently misquoted dates—such as Jinnah's admission to Lincoln's Inn (**5 June 1893**) and Call to the Bar (**29 April 1896**), or enrollment at Sindh Madressatul Islam (**4 July 1887 – 30 January 1892**)—were cross-checked directly against official institutional archives rather than repeated from informal summaries.
4. **Distinguishing Fact from Interpretation:** Particularly across the **Vision for Pakistan** exhibition, every pillar carries an explicit editorial note separating Jinnah's verbatim historical words from contextual historical synthesis.
5. **Authentic Photography Only:** Every image in the Photo Gallery and Biography was inspected visually after downloading from Wikimedia Commons / Imperial War Museum. One image retrieved during automated discovery contained a third-party text watermark (*"3D Illumination Show"*) and was deliberately rejected and deleted before publication. No AI-generated imagery is presented as archival photography.

## 2. Citation Architecture

Every historical entity in `src/data/` references one or more unique Source IDs:

- `BIO-XXX`: Biographical records & monographs
- `TIME-XXX`: Constitutional & chronological archival collections
- `SPEECH-XXX`: Verified speeches, addresses, and radio broadcasts
- `QUOTE-XXX`: Verified standalone statements & sayings
- `DOC-XXX`: Multi-volume document series & legislative repositories
- `GALLERY-XXX`: Public-domain photographic repositories

Clicking any `<SourceBadge />` anywhere in the application deep-links straight to `/sources#<ID>` and highlights the exact supporting reference card.

## 3. Known Scope Boundaries & Honesty Notes

- Restricted archival PDFs/scans hosted by the National Archives of Pakistan or British Library are linked via their official repositories rather than mirrored without permission. The Document Archive instead provides downloadable plain-text citation sheets (`.txt`) for researchers and students.
- Gallery categories lacking locally verified public-domain photographs (e.g., Early Life, Education, London) are intentionally omitted from the active gallery filter bar rather than padded with unverified or synthetic pictures.
