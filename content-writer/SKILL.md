---
name: content-writer
description: Write one SEO article or web page (blog post, service page, homepage copy, location page) from a target keyword or a plain description, using a four-stage pipeline - Researcher (live SERP keywords, entities, People Also Ask), Outline Creator (H2/H3 hierarchy, optional pause for Chris to edit), Writer (section by section with real-time facts and optional citations), Editor (cuts repetition and AI-sounding words, 1-2 sentence paragraphs). Options match a pro content-writer tool - length preset or exact section count, point of view, FAQ, key takeaways, cite sources, company unique value, city Wikipedia link, custom outline with {keyword} variables. Use when Chris says "write an article", "write a blog post about", "write content for <keyword>", "content writer", "write the service page", "write the homepage copy for", or /content-writer. Not for briefs only (seo-content-brief), not for grading existing content (seo-content), not for building a whole rank-and-rent site (rank-and-rent-site, which may call this for copy).
---

**Needs:** the Firecrawl connector (`firecrawl_search`, `firecrawl_scrape`) for
AI-Powered research and real-time data. Without it, say so and run in Default mode.

# Content Writer

A rebuild of the "agentic" content-writer workflow (Ippei's Content Writer, studied
2026-12-10 from its free page) as a Claude skill. Four specialists run in order and
each checks the work before it. Our version runs the paid-tier features for free,
because Claude can search and read the SERPs itself.

## 0. Collect the brief (one message, defaults filled in)

Read the request and fill this table. Ask ONE question only if the target keyword
or the business is missing. Everything else takes its default; show the filled
table in one compact block so Chris can change anything before research starts.

| Option | Default | Choices |
|---|---|---|
| Target | (required) | keyword, or a description like "homepage of a roof repair company in Dallas, TX - company name is Legacy Roof Repair" |
| SEO optimization | AI-Powered | Default (own knowledge only) / Manual (Chris lists keywords and entities) / AI-Powered (research the top results, stage 1) |
| Related keywords | none | comma or line list; each is assigned to the section it fits |
| Length | Default (AI picks, about 9 sections, about 1,900 words) | Short 2-3 sections 450-900 / Shorter 3-5 950-1,350 / Medium 5-7 1,350-1,870 / Long 7-10 1,900-2,440 / Longer 10-12 2,350-2,940 / Custom N sections. About 220 words per section |
| Point of view | First person plural (we) for a business, second person (you) for a guide | I / we / you / third person |
| Real-time data | on | per-section facts pulled from current search results |
| Cite sources | off | inline links to the sources used |
| Outline editor | on | stop after the outline for Chris to reorder, delete, add, or add per-section notes |
| FAQ section | on | from People Also Ask and related searches |
| Key takeaways | off | intro gets a bulleted Key Takeaways box |
| Unique value | none | what the company does differently; woven into the relevant sections |
| City Wikipedia link | none | read it for local facts (landmarks, neighborhoods, climate, population) |
| Custom outline | none | H2/H3 list; `{keyword}`, `{location}`, `{service}` etc. are filled from the target |
| Output | markdown file | markdown / HTML / straight into a site data file Chris names |

## 1. Researcher

Skip for Default mode. Manual mode: use Chris's list, then do step 1d only.

a. `firecrawl_search` the target keyword (limit 10, the city as `location` for local
   terms). Note the search intent and the page types that rank (guide, service page,
   list, comparison). The article matches the dominant type.
b. `firecrawl_scrape` the top 3-5 organic results (skip directories, Reddit, YouTube).
   Pull: their H2/H3s, the subtopics every one covers, the subtopics only one covers
   (gap ideas), numbers and facts with dates.
c. Build the term list: 40-100 keywords and entities (services, materials, brands,
   places, tools, problems, prices, regulations). Group them by subtopic.
d. Collect questions. `firecrawl_search` does NOT return People Also Ask (checked
   2026-12-10), so build the list from: the FAQ sections of the scraped pages, H2/H3s
   phrased as questions, and 2-3 extra searches in question form ("how much does
   <service> cost in <city>", "how long does <service> take", "is <x> worth it")
   whose result titles are real questions. Keep 6-10. DataForSEO PAA only if Chris
   approves the paid pull.
   Watch for mixed intent: for "roof repair cost Dallas" half the results were about
   full replacement. Write for the intent the keyword states, and give the other
   intent one short section.
e. If a city Wikipedia link was given, scrape it and keep 5-8 usable local facts.

Write `research.md` next to the output: intent, page type, term groups, questions,
facts with source URLs. Never invent a number; a fact with no source does not go in.

## 2. Outline Creator

- One H1 that contains the target keyword. Under it a short intro (and Key Takeaways
  if on).
- H2s cover every subtopic the top results share, plus 1-2 gap subtopics; H3s only
  where an H2 truly splits. Respect the length setting's section count.
- Order follows the reader's path: what it is / why it matters, then options, cost,
  process, how to choose, then local or company sections, then FAQ, then a closing
  with one call to action (for a business page).
- Assign every term from stage 1 to the section it belongs in; list them under the
  heading in the outline. Note which real-time fact each section will use.
- A custom outline replaces this step: fill its variables and keep its order exactly.

If the outline editor is on, show the outline and STOP. Chris can reorder, delete,
add sections, or attach notes, background info or a custom instruction to any
section. Continue only on his go.

## 3. Writer

Write one section at a time, top to bottom, each about 220 words unless the length
setting says otherwise.

- Use the section's assigned terms naturally; never force a term that reads wrong.
- Put the direct answer in the first sentence of each section (good for featured
  snippets and AI answers), then the detail.
- Real-time data on: each section uses at least one sourced fact from research
  (refresh with a quick `firecrawl_search` if the section needs something the
  research lacks). Cite sources on: link the source inline at the fact.
- Unique value: put each point where it proves something, not all in one block.
- Hold the chosen point of view the whole way through.
- FAQ: 5-8 questions from stage 1d, each answered in 2-4 sentences, answer first.
- Business pages follow Chris's rules: no invented reviews, years in business, awards,
  licenses or job counts. Anything only the business can supply is written as
  `[NEEDS INPUT: ...]`. Prices are "typical" market ranges with a source.

## 4. Editor

Run every rule in `references/editor-rules.md` over the whole draft, then re-read it
start to finish once more. The editor's job is to make it read like a person wrote
it: no repeated points between sections, no AI words, short paragraphs.

## 5. Deliver

Save to the folder Chris works in (or the session folder): `<slug>.md` (plus
`<slug>.html` if asked) and `research.md`. Front matter: title tag (under 60
characters, keyword first), meta description (140-155 characters), slug, target
keyword, word count. Then report in chat: word count, section count, the terms used
vs planned, facts cited, and every `[NEEDS INPUT]` left for Chris.

Nothing gets published, pushed or pasted into a live site without Chris's yes.
