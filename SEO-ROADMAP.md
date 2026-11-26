# StudentPocket – 3-Month SEO Roadmap

No search volumes or traffic numbers are claimed here. Treat every target as a hypothesis and check it against Google Search Console data once it exists. A new site on a new domain typically takes weeks to be indexed and months to earn meaningful impressions, so the early goal is correct indexing and learning what people actually search, not traffic.

## Target query types (intent, not volume)
| Query type | Page |
|---|---|
| calculate attendance percentage; how many classes can I miss | `tools/attendance.html` |
| CGPA calculator; diploma / university CGPA | `tools/cgpa.html` |
| semester GPA calculator | `tools/gpa.html` |
| percentage from marks | `tools/percentage.html` |
| study timetable generator | `tools/timetable.html` |
| exam countdown | `tools/countdown.html` |
| backlog study plan | `tools/backlog.html` |
| student monthly budget calculator | `tools/budget.html` |

Build one strong page per intent rather than many near-duplicates.

## Month 1 – Launch and get indexed
**Technical**
- Publish on GitHub Pages; put the real address in `sitemap.xml` and `robots.txt`.
- Add a canonical link to each page once you have the final address (optional but good practice).
- Set up Google Search Console (below) and submit `sitemap.xml`.
- Confirm in the URL Inspection tool that the homepage and the 8 core tool pages are “URL is on Google”. Use “Request indexing” sparingly (a handful of key pages), not for every page.
- Check mobile usability and Core Web Vitals in Search Console later (needs real-user data) and PageSpeed Insights now.

**Search Console setup**
1. Open search.google.com/search-console → **Add property**.
2. Prefer **URL prefix** and enter your GitHub Pages address. For verification use the **HTML tag** method: paste the `<meta name="google-site-verification" …>` tag into `<head>` (add to `index.html`; the generator makes it easy to add to every page). 
3. Sitemaps → submit `sitemap.xml`.
4. Re-check weekly: Pages (indexing status), Performance (queries, clicks, impressions).

**Content**: the 14 tools and 3 guides already shipped each have an intro, steps, formula and FAQ. Read each once as a student would and fix anything unclear.

**Internal linking**: every tool links to 2–3 related tools; the homepage links to all tools; the footer links to key tools and info pages; guides link to the relevant tools. Keep this pattern for every new page.

## Month 2 – Depth on the best-fit queries
- In Search Console Performance, list the queries that earn impressions. Where a query matches a page loosely, improve that page’s heading, intro or FAQ to answer it directly (naturally, no keyword stuffing).
- Add 4–6 guides answering real questions, for example: attendance rules explained generally, how to plan study before exams, how to convert marks to percentage, how to make a revision plan, how to avoid scholarship scams. Each should be original, specific and genuinely useful; do not publish thin or AI-padded articles.
- Add worked examples to calculator pages (already started in the guides).
- Consider variant pages **only** where they serve a different need (for example a GPA calculator on a 4.0 scale vs a CGPA calculator for a particular grading system) and the content is truly different. Avoid dozens of near-identical pages.
- Add structured data only where it matches visible content (FAQ markup is already present on tool pages; note that Google may not show FAQ rich results for most sites).

## Month 3 – Distribution and measurement
**Organic social (free, realistic)**
- Share genuinely useful tools where students already ask questions: relevant subreddits and student communities (follow each community’s self-promotion rules, answer the question first, link second), Instagram/YouTube Shorts demos of 20–30 seconds (“How many classes can you miss? Here’s the formula”), WhatsApp/Telegram study groups, college clubs.
- Ask friends and classmates to try the tools and tell you what is confusing.
- Do not buy links, run comment spam, or use bots. They risk penalties.

**Measuring traffic and engagement**
- Search Console: impressions, clicks, average position, click-through rate by query and page.
- Privacy-friendly analytics (when you add it, update the Privacy Policy first): look at which tools get used, bounce vs return visits, and devices.
- Qualitative: ask for feedback via your contact method; note which tools people ask you to add.
- Review monthly: which pages have impressions but low clicks (improve title/description), which have clicks but poor engagement (improve the tool or explanation).

## Ongoing technical checklist
- Every page: unique title and description, one H1, working internal links (already checked).
- Keep pages fast: no heavy images or libraries (current pages are small and have no external dependencies).
- Update `sitemap.xml` when you add pages (the generator does this).
- Keep information accurate; add “last updated” notes on guides when you revise them.
