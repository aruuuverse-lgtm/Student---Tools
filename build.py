#!/usr/bin/env python3
"""Generates every StudentPocket HTML page from content.py. Run: python3 build.py"""
import json, html, os, datetime
from content import *

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SITE = 'https://YOUR-USERNAME.github.io/StudentPocket'   # <-- replace after deploying (sitemap.xml, robots.txt)
TODAY = datetime.date.today().isoformat()
esc = html.escape

NAV = [('Home', 'index.html'), ('Calculators', 'index.html#calculators'), ('Study Tools', 'index.html#study'),
       ('Academic Tools', 'index.html#academic'), ('Scholarships', 'pages/scholarships.html'), ('Resources', 'pages/resources.html')]

def svg(inner, size=22):
    return ('<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">%s</svg>') % (size, size, inner)

LOGO = ('<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="currentColor"/>'
        '<path d="M9 12h14v11a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2zM12 12V9.5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 20 9.5V12" '
        'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>')

def header(p, current=''):
    links = ''.join('<a href="%s%s"%s>%s</a>' % (p, u, ' aria-current="page"' if u == current else '', n) for n, u in NAV)
    return ('<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="container bar">'
      '<a class="logo" href="%sindex.html" aria-label="StudentPocket home">%s<span>StudentPocket</span></a>'
      '<nav id="site-nav" class="site-nav" aria-label="Main">%s<div class="nav-search"><input type="search" data-search placeholder="Search tools" aria-label="Search tools" autocomplete="off"><ul class="search-results" hidden></ul></div></nav>'
      '<button type="button" class="icon-btn theme-btn" aria-label="Toggle dark mode" aria-pressed="false">%s</button>'
      '<button type="button" class="icon-btn menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">%s</button>'
      '</div></header>') % (p, LOGO, links,
      svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', 20), svg('<path d="M4 6h16M4 12h16M4 18h16"/>', 20))

def footer(p):
    return ('<footer class="site-footer"><div class="container"><div class="foot">'
      '<div><strong>StudentPocket</strong><p class="muted">Free tools to calculate, plan, organize and study smarter.</p></div>'
      '<div><strong>Tools</strong><ul>%s</ul></div>'
      '<div><strong>StudentPocket</strong><ul><li><a href="%spages/about.html">About</a></li><li><a href="%spages/contact.html">Contact</a></li>'
      '<li><a href="%spages/privacy.html">Privacy Policy</a></li><li><a href="%spages/terms.html">Terms and Conditions</a></li>'
      '<li><a href="%spages/disclaimer.html">Disclaimer</a></li><li><a href="%spages/sitemap.html">Sitemap</a></li></ul></div></div>'
      '<p class="copy">© 2026 StudentPocket. All rights reserved.</p></div></footer>') % (
      ''.join('<li><a href="%stools/%s.html">%s</a></li>' % (p, s, BY_SLUG[s]['name']) for s in ['cgpa', 'attendance', 'percentage', 'pomodoro', 'budget']),
      p, p, p, p, p, p)

def page(path, title, desc, body, current='', scripts=(), jsonld=None, extra_main=''):
    depth = path.count('/')
    p = '../' * depth
    ld = '<script type="application/ld+json">%s</script>' % json.dumps(jsonld, ensure_ascii=False) if jsonld else ''
    sc = ''.join('<script src="%s" defer></script>' % s for s in ['%sassets/tools-index.js' % p, '%sscript.js' % p] + list(scripts))
    doc = ('<!doctype html>\n<html lang="en" data-root="%s"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
      '<title>%s</title><meta name="description" content="%s"><meta name="robots" content="index,follow">'
      '<meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:type" content="website"><meta property="og:site_name" content="StudentPocket">'
      '<meta name="theme-color" content="#4338ca"><link rel="icon" href="%sassets/favicon.svg" type="image/svg+xml">'
      '<script>try{var t=localStorage.getItem("sp-theme");if(t==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}</script>'
      '<link rel="stylesheet" href="%sstyle.css">%s</head><body>%s<main id="main">%s</main>%s%s</body></html>\n') % (
      p, esc(title), esc(desc, True), esc(title, True), esc(desc, True), p, p, ld, header(p, current), body, footer(p), sc)
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, 'w', encoding='utf-8').write(doc)

def card(t, p, new=False):
    return ('<a class="card tool-card" href="%stools/%s.html"><span class="ico">%s</span><span><h3>%s%s</h3><p>%s</p></span></a>') % (
        p, t['slug'], svg(ICONS[t['slug']]), esc(t['name']), '<span class="badge">New</span>' if new else '', esc(t['short']))

# ---------- tool pages ----------
def tool_page(t):
    p = '../'
    rel = ''.join('<li><a href="%s.html">%s</a> — %s</li>' % (s, BY_SLUG[s]['name'], esc(BY_SLUG[s]['short'])) for s in t['related'])
    faq = ''.join('<details><summary>%s</summary><p>%s</p></details>' % (esc(q), a) for q, a in t['faqs'])
    steps = ''.join('<li>%s</li>' % esc(s) for s in t['steps'])
    notice = '<p class="notice"><strong>Note:</strong> %s</p>' % esc(t['notice']) if t.get('notice') else ''
    body = ('<div class="container"><nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a> / <span>%s</span></nav>'
      '<div class="page-head"><h1>%s</h1><p class="lead">%s</p></div>'
      '<section class="card tool" aria-label="%s">%s</section>'
      '<div class="prose"><h2>How to use the %s</h2><ol>%s</ol>%s<h2>Formula and method</h2>%s'
      '<h2>Frequently asked questions</h2>%s<h2>Related tools</h2><ul>%s</ul></div></div>') % (
      esc(t['name']), esc(t['h1']), esc(t['lead']), esc(t['name']), t['ui'], esc(t['name']), steps, notice, t['formula'], faq, rel)
    ld = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': html.unescape(__import__('re').sub('<[^>]+>', '', a))}} for q, a in t['faqs']]}
    page('tools/%s.html' % t['slug'], t['title'], t['meta'], body, scripts=['%sassets/tool-%s.js' % (p, t['slug'])], jsonld=ld)

for t in TOOLS: tool_page(t)

# ---------- homepage ----------
pop = ''.join(card(BY_SLUG[s], '') for s in POPULAR)
cats = ''
for cid, cname, cdesc in CATS:
    items = [t for t in TOOLS if t['cat'] == cid]
    cats += '<div class="cat" id="%s"><h3>%s</h3><p class="muted">%s</p><div class="grid">%s</div></div>' % (cid, cname, cdesc, ''.join(card(t, '') for t in items))
newc = ''.join(card(BY_SLUG[s], '', True) for s in NEW)
picks = ''.join('<li><a href="tools/%s.html">%s</a> — %s</li>' % (s, BY_SLUG[s]['name'], esc(BY_SLUG[s]['short'])) for s in PICKS)
guides = ''.join('<li><a href="guides/%s.html">%s</a><br><span class="muted">%s</span></li>' % (g, esc(n), esc(d)) for g, n, d in GUIDES)
chips = ''.join('<a class="chip" href="tools/%s.html">%s</a>' % (s, BY_SLUG[s]['name']) for s in ['cgpa', 'attendance', 'percentage', 'pomodoro'])
home_body = ('<section class="hero"><div class="container"><span class="pill">Free tools · No sign-up · Works in your browser</span>'
  '<h1>Everything a student needs. One place.</h1><p class="sub">Free tools to calculate, plan, organize and study smarter.</p>'
  '<div class="search"><input type="search" data-search placeholder="Search tools, e.g. attendance, CGPA, timer" aria-label="Search tools" autocomplete="off"><ul class="search-results" hidden></ul></div>'
  '<div class="chips"><span class="muted">Popular:</span>%s</div></div></section>'
  '<section class="block"><div class="container"><div class="sec-head"><h2>Popular tools</h2><p>Common starting points for students</p></div><div class="grid pop">%s</div></div></section>'
  '<section class="block"><div class="container"><div class="sec-head"><h2>All tools by category</h2><p>%d tools, all free</p></div>%s</div></section>'
  '<section class="block"><div class="container"><div class="sec-head"><h2>Featured</h2></div><div class="cols">'
  '<div><h3>Recently added</h3><div class="grid" style="grid-template-columns:1fr">%s</div></div>'
  '<div class="card"><h3>Editor’s picks</h3><p class="muted">Chosen for common student needs. We do not have usage data yet, so this is not a popularity ranking.</p><ul class="list-plain">%s</ul></div>'
  '<div class="card"><h3>Student guides</h3><ul class="list-plain">%s</ul></div></div></div></section>') % (chips, pop, len(TOOLS), cats, newc, picks, guides)
page('index.html', 'StudentPocket – Free Student Calculators, Planners & Study Tools',
     'Free tools for students: CGPA, attendance and percentage calculators, Pomodoro timer, study timetable, exam countdown, budget planner and more.',
     home_body, current='index.html', jsonld={'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'StudentPocket', 'description': 'Free tools to calculate, plan, organize and study smarter.'})

# ---------- static pages ----------
def simple(path, title, desc, h1, content, current=''):
    body = '<div class="container narrow"><nav class="crumbs" aria-label="Breadcrumb"><a href="%sindex.html">Home</a> / <span>%s</span></nav><div class="page-head"><h1>%s</h1></div><div class="prose">%s</div></div>' % ('../' * path.count('/'), esc(h1), esc(h1), content)
    page(path, title, desc, body, current)

simple('pages/about.html', 'About StudentPocket', 'StudentPocket is a free collection of calculators, planners and study tools for students.', 'About StudentPocket',
 '<p>StudentPocket is a free set of tools for school, college, university, diploma and exam-preparation students. The goal is simple: small, fast tools that solve everyday student problems without sign-ups, pop-ups or clutter.</p>'
 '<h2>How it works</h2><p>Everything runs in your browser. Calculations happen on your device, and tools that remember things (like the assignment planner) store them only in your browser’s local storage.</p>'
 '<h2>Accuracy</h2><p>Each tool explains its formula so you can check the working. Grading rules differ between institutions, so always confirm results with your own university, board or teacher.</p>'
 '<h2>Plans</h2><p>The core tools will stay free. We may add non-intrusive advertising or optional extras in future, and this page and the <a href="privacy.html">Privacy Policy</a> will be updated first.</p>')
simple('pages/contact.html', 'Contact StudentPocket', 'How to get in touch with StudentPocket about feedback, errors or suggestions.', 'Contact',
 '<p>We welcome bug reports, corrections and tool suggestions.</p><p class="notice"><strong>Site owner:</strong> add your preferred contact method here before publishing (for example an email address or your GitHub issues link). Open <code>pages/contact.html</code> and replace this paragraph. No contact details are invented in this template.</p>'
 '<h2>What to include</h2><ul><li>The tool name and page address.</li><li>What you entered and what you expected.</li><li>Your device and browser.</li></ul><p>Please do not send passwords, ID numbers or other sensitive information.</p>')
simple('pages/privacy.html', 'Privacy Policy – StudentPocket', 'How StudentPocket handles your data: no accounts, no tracking by default, and local-only storage.', 'Privacy Policy',
 '<p><em>Last updated: November 2026</em></p><h2>Summary</h2><p>StudentPocket does not require an account and does not collect personal information through its tools.</p>'
 '<h2>Data you enter</h2><p>Numbers and text you type into calculators are processed in your browser. They are not sent to us or to any server.</p>'
 '<h2>Local storage</h2><p>Some tools save data in your browser’s localStorage so it is available next time: Pomodoro settings, exam countdowns, assignments, backlog plans, the topic list, your theme choice and (only if you tick “Remember”) the budget calculator. This data stays on your device. Each tool has a button to delete it, and you can also clear site data in your browser settings. Please do not enter sensitive information.</p>'
 '<h2>Cookies, analytics and ads</h2><p>This version sets no cookies and includes no analytics or advertising. If we add analytics or ads later, this policy will be updated before they go live and will describe them, including any consent choices.</p>'
 '<h2>Hosting and external links</h2><p>The site is hosted on a static hosting provider that may keep standard server logs. Links to other websites are governed by those sites’ own policies.</p>'
 '<h2>Children</h2><p>The site is meant to be usable by students of all ages and does not knowingly collect personal data from anyone.</p>')
simple('pages/terms.html', 'Terms and Conditions – StudentPocket', 'Terms of use for the StudentPocket website and tools.', 'Terms and Conditions',
 '<p><em>Last updated: November 2026</em></p><p>By using StudentPocket you agree to these terms.</p><h2>Use of the tools</h2><p>The tools are provided free for personal, educational use. Do not misuse the site, attempt to disrupt it, or copy it in a way that misrepresents the source.</p>'
 '<h2>No warranty</h2><p>Tools are provided “as is” without warranties of any kind. We try to make calculations correct but cannot guarantee that they are error-free or suitable for your institution’s rules.</p>'
 '<h2>Limitation of liability</h2><p>To the extent permitted by law, StudentPocket is not liable for losses arising from use of the site or reliance on its results. See the <a href="disclaimer.html">Disclaimer</a>.</p>'
 '<h2>Changes</h2><p>We may update these terms and the site at any time.</p>')
simple('pages/disclaimer.html', 'Disclaimer – StudentPocket', 'Important notes about the accuracy and use of StudentPocket calculators and external links.', 'Disclaimer',
 '<h2>Results are estimates</h2><p>Grades, CGPA/GPA, percentage conversions and attendance rules differ between boards, universities and countries. Results here are for guidance. Your institution’s official rules and marksheets always take priority.</p>'
 '<h2>Not professional advice</h2><p>Study plans and budgets are general tools, not academic, financial or professional advice.</p>'
 '<h2>External links</h2><p>Links to scholarship portals and resources are provided for convenience. We do not control them and do not guarantee their content or availability. Always check details, eligibility and deadlines on the official website.</p>')
simple('pages/scholarships.html', 'Scholarships for Students – Where to Look | StudentPocket', 'Starting points for finding genuine scholarships: official government portals and how to avoid scholarship scams.', 'Scholarships',
 '<p>We do not list individual scholarships because eligibility and deadlines change every year. Instead, start at official sources and verify everything there.</p>'
 '<h2>Official starting points (India)</h2><ul><li><a href="https://scholarships.gov.in" rel="noopener" target="_blank">National Scholarship Portal (scholarships.gov.in)</a> — central and state scholarship schemes in one place.</li>'
 '<li><a href="https://www.aicte-india.org" rel="noopener" target="_blank">AICTE</a> — information on scholarship schemes for technical education students.</li>'
 '<li>Your state’s scholarship or social welfare department portal.</li><li>Your college or university scholarship cell.</li></ul>'
 '<h2>How to stay safe</h2><ul><li>Genuine scholarships do not ask you to pay a fee to apply or to “release” money.</li><li>Check the web address and apply only on official sites.</li><li>Keep scanned documents ready and note deadlines early.</li><li>Never share OTPs, passwords or bank PINs with anyone.</li></ul>'
 '<p class="muted">Links open external websites; see our <a href="disclaimer.html">Disclaimer</a>.</p>', current='pages/scholarships.html')
simple('pages/resources.html', 'Student Resources and Guides | StudentPocket', 'Guides and trusted external learning resources for students.', 'Resources',
 '<h2>StudentPocket guides</h2><ul>%s</ul><h2>Free learning resources</h2><ul>'
 '<li><a href="https://ncert.nic.in" rel="noopener" target="_blank">NCERT</a> — official textbooks for school students.</li>'
 '<li><a href="https://swayam.gov.in" rel="noopener" target="_blank">SWAYAM</a> — free online courses from Indian institutions.</li>'
 '<li><a href="https://nptel.ac.in" rel="noopener" target="_blank">NPTEL</a> — video lectures and courses in engineering and sciences.</li></ul>'
 '<h2>Tools to start with</h2><ul>%s</ul>' % (''.join('<li><a href="../guides/%s.html">%s</a> — %s</li>' % (g, esc(n), esc(d)) for g, n, d in GUIDES),
  ''.join('<li><a href="../tools/%s.html">%s</a></li>' % (s, BY_SLUG[s]['name']) for s in POPULAR)), current='pages/resources.html')

# sitemap page
sm = '<h2>Main</h2><ul><li><a href="../index.html">Home</a></li>' + ''.join('<li><a href="%s">%s</a></li>' % (u, n) for n, u in [('About', 'about.html'), ('Contact', 'contact.html'), ('Scholarships', 'scholarships.html'), ('Resources', 'resources.html'), ('Privacy Policy', 'privacy.html'), ('Terms and Conditions', 'terms.html'), ('Disclaimer', 'disclaimer.html')]) + '</ul>'
for cid, cname, _ in CATS:
    sm += '<h2>%s</h2><ul>%s</ul>' % (cname, ''.join('<li><a href="../tools/%s.html">%s</a></li>' % (t['slug'], t['name']) for t in TOOLS if t['cat'] == cid))
sm += '<h2>Guides</h2><ul>%s</ul>' % ''.join('<li><a href="../guides/%s.html">%s</a></li>' % (g, esc(n)) for g, n, _ in GUIDES)
simple('pages/sitemap.html', 'Sitemap – StudentPocket', 'All pages on StudentPocket: tools, guides and information pages.', 'Sitemap', sm)

# ---------- guides ----------
G = {
'attendance-percentage-guide': ('<p>Attendance percentage tells you what share of the classes held so far you have attended.</p><h2>The formula</h2><div class="formula">attendance % = classes attended ÷ total classes held × 100</div>'
 '<p>Example: you attended 42 of 56 classes. 42 ÷ 56 × 100 = 75%.</p><h2>How many classes can you miss?</h2><p>If your requirement is 75% and you have attended 45 of 50 classes, you can miss up to 10 more: 45 ÷ 60 = 75%. Miss an 11th and you drop to 45 ÷ 61 ≈ 73.8%.</p>'
 '<h2>How many must you attend to recover?</h2><p>If you have attended 30 of 50 (60%) and need 75%, attending the next 30 classes in a row gives 60 ÷ 80 = 75%. Recovery is slower than it looks, which is why early attendance matters.</p>'
 '<h2>Tips</h2><ul><li>Check your institution’s official requirement; it varies and may include provisions for medical leave.</li><li>Track attendance weekly, not at the end of term.</li><li>Do not forget that classes still to be held change the total.</li></ul>'
 '<p>Try it: <a href="../tools/attendance.html">Attendance Calculator</a>.</p>'),
'cgpa-gpa-percentage-guide': ('<p>These three numbers measure academic performance in different ways, and there is no single universal conversion.</p><h2>Percentage</h2><p>Marks obtained divided by total marks, times 100.</p>'
 '<h2>GPA</h2><p>The average of grade points for a term, optionally weighted by credits. A 4.0 scale is common in the US; many Indian universities use a 10-point scale.</p>'
 '<h2>CGPA</h2><p>The cumulative figure across all semesters. Institutions differ on whether it is computed from semester SGPAs or from every subject’s grade points.</p>'
 '<h2>Converting between them</h2><p>Some boards and universities publish a multiplier or a formula to convert CGPA to percentage. Others do not allow conversion at all. Use only the method your institution or the receiving institution states.</p>'
 '<p>Tools: <a href="../tools/cgpa.html">CGPA Calculator</a>, <a href="../tools/gpa.html">GPA Calculator</a>, <a href="../tools/percentage.html">Percentage Calculator</a>.</p>'),
'study-timetable-guide': ('<p>A timetable only works if you can actually follow it. These rules keep it realistic.</p><h2>1. Start from your real free time</h2><p>List the hours you truly have after classes, travel, meals and sleep. Plan inside that window, not an ideal one.</p>'
 '<h2>2. Split long subjects into blocks</h2><p>Most people concentrate best in blocks of about 25–60 minutes. Take a short break after each.</p><h2>3. Rotate subjects</h2><p>Switching between subjects across the day often helps retention more than one long session on a single subject.</p>'
 '<h2>4. Plan less than you think</h2><p>Leave slack for things that run over. Missing a plan teaches you to ignore it.</p><h2>5. Review weekly</h2><p>Adjust times that did not work and move unfinished topics forward.</p>'
 '<p>Try the <a href="../tools/timetable.html">Study Timetable Generator</a>, <a href="../tools/pomodoro.html">Pomodoro Timer</a> and <a href="../tools/backlog.html">Backlog Study Planner</a>.</p>'),
}
for g, n, d in GUIDES:
    simple('guides/%s.html' % g, n + ' | StudentPocket', d, n, G[g])

# ---------- data files ----------
idx = [{'slug': t['slug'], 'name': t['name'], 'desc': t['short'], 'kw': t['kw']} for t in TOOLS]
open(os.path.join(OUT, 'assets/tools-index.js'), 'w').write('window.SP_TOOLS=' + json.dumps(idx, ensure_ascii=False) + ';\n')
open(os.path.join(OUT, 'assets/favicon.svg'), 'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#4338ca"/><path d="M9 12h14v11a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2zM12 12V9.5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 20 9.5V12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>')
urls = ['index.html'] + ['tools/%s.html' % t['slug'] for t in TOOLS] + ['guides/%s.html' % g for g, _, _ in GUIDES] + ['pages/%s.html' % x for x in ['about', 'contact', 'scholarships', 'resources', 'privacy', 'terms', 'disclaimer', 'sitemap']]
open(os.path.join(OUT, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ''.join('<url><loc>%s/%s</loc><lastmod>%s</lastmod></url>\n' % (SITE, '' if u == 'index.html' else u, TODAY) for u in urls) + '</urlset>\n')
open(os.path.join(OUT, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n' % SITE)
print('built', len(urls), 'pages')
