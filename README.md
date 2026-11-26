# StudentPocket

Free calculators, planners and study tools for students. Plain HTML, CSS and JavaScript: no build step, no server, no framework. It works on any static host, including GitHub Pages.

## What's inside

```
index.html            Homepage
style.css             Design system (colours, spacing, components, dark mode)
script.js             Shared code: theme, menu, search, small helpers
sitemap.xml           For search engines (edit the web address, see below)
robots.txt            For search engines (edit the web address, see below)
tools/                14 tool pages (cgpa, attendance, percentage, marks, pomodoro,
                      timetable, countdown, assignment, gpa, credit, backlog, budget,
                      typing, topic-picker)
pages/                About, Contact, Privacy, Terms, Disclaimer, Scholarships,
                      Resources, Sitemap
guides/               3 student guides
assets/               favicon, tools-index.js (powers search), one tool-*.js per tool
generator/            (optional) Python script that regenerates the HTML pages
docs/                 SEO roadmap and monetization plan
```

## Before you publish: 3 small edits

1. **Web address in `sitemap.xml` and `robots.txt`.** Replace `https://YOUR-USERNAME.github.io/StudentPocket` with your real address (shown in Step 5 below) in both files. Search engines need real addresses.
2. **Contact page.** Open `pages/contact.html` and replace the yellow note with your real contact method (for example an email address or GitHub issues link). Nothing was invented for you.
3. **Privacy page.** Read `pages/privacy.html`. It is accurate for this version (no cookies, no analytics, no ads). Update it before adding analytics or ads.

You can edit a file on GitHub from your phone: open it, tap the pencil icon, change the text, tap **Commit changes**.

---

## Deploying to GitHub Pages (beginner, Android phone)

Tip: in Chrome on Android, open the **⋮ menu** and tick **Desktop site** for the GitHub steps below. GitHub's mobile layout hides some buttons.

### Step 1 – Create a GitHub account
Go to github.com, sign up, and verify your email.

### Step 2 – Create the repository
1. Tap **+** (top right) → **New repository**.
2. Repository name: `StudentPocket`.
3. Choose **Public** (free GitHub Pages needs a public repository on free accounts).
4. Tick **Add a README file** and tap **Create repository**.

### Step 3 – Get the files onto your phone
1. Download `StudentPocket.zip` from this chat.
2. Open the **Files** app → find the zip → tap it → **Extract**. You now have a `StudentPocket` folder.

### Step 4 – Upload the files (one folder at a time)
GitHub's uploader on Android cannot upload folders, so you upload the files of each folder separately. This is a one-time job.

**a) Root files.** In your repository tap **Add file → Upload files**, choose these from the extracted folder: `index.html`, `style.css`, `script.js`, `sitemap.xml`, `robots.txt`. Tap **Commit changes**.

**b) The `tools` folder.** Tap **Add file → Create new file**. In the name box type `tools/placeholder.txt` (typing the `/` creates the folder). Write any text and commit. Open the new `tools` folder → **Add file → Upload files** → select all 14 files inside the `tools` folder on your phone → **Commit changes**. (You can delete `placeholder.txt` later.)

**c) Repeat (b)** for these folders and their contents:
- `pages` (8 files)
- `guides` (3 files)
- `assets` (favicon.svg, tools-index.js and 14 `tool-*.js` files)

Check the file list at the end: you should see `index.html`, `style.css`, `script.js`, `sitemap.xml`, `robots.txt` and the folders `tools`, `pages`, `guides`, `assets`.

*Easier on a computer:* drag the whole `StudentPocket` folder contents into **Add file → Upload files** and commit.

### Step 5 – Turn on GitHub Pages
1. In the repository tap **Settings → Pages** (left menu).
2. Under **Build and deployment → Source** choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. Wait 1–3 minutes and refresh the Pages screen.

### Step 6 – Find your published link
The Pages screen shows: *“Your site is live at https://YOUR-USERNAME.github.io/StudentPocket/”*. Open it, check the homepage and a few tools.

Now do the “3 small edits” above, putting this exact address into `sitemap.xml` and `robots.txt`.

### Step 7 – Updating the site later
- **Small text change:** open the file in GitHub → pencil icon → edit → **Commit changes**. The site updates in a minute or two.
- **Replace a file:** open its folder → **Add file → Upload files** → upload a file with the same name → commit.
- If you do not see a change, refresh with a hard reload or wait a couple of minutes (browsers cache files).

### If something goes wrong
- **404 page:** check Settings → Pages shows your site as published, and that `index.html` is in the root, not inside another folder.
- **Page looks unstyled:** `style.css` is missing from the root, or its name has different capital letters. File names are case-sensitive.
- **A tool does nothing:** a file in `assets/` did not upload (each tool needs its `tool-<name>.js`).

---

## Regenerating pages (optional, for later)
All 14 tool pages, the homepage and the info pages are generated by `generator/build.py` from `generator/content.py`. To change tool text or add a tool, edit `content.py`, add `assets/tool-<slug>.js`, and run `python3 build.py` on a computer. For small edits you can instead edit the HTML directly.

## Adding a new tool
1. Add a `tool(...)` entry in `content.py` (title, description, UI markup, FAQs).
2. Create `assets/tool-<slug>.js` using the helpers in `script.js` (`SP.h`, `SP.num`, `SP.store`, …).
3. Run `build.py`. The tool is added to the homepage, search, footer, sitemap and sitemap.xml automatically.

## Testing status (honest summary)
Automated checks were run in headless Chromium on a phone-sized viewport: every page loads with no JavaScript errors and no horizontal overflow; all internal links resolve; titles and descriptions are unique; and the calculators (attendance, percentage, CGPA, marks, GPA, credit, budget, timetable), exam countdown, assignment planner, backlog planner, topic picker, typing test and Pomodoro timer were exercised with known inputs, including invalid inputs and localStorage persistence. **Not tested:** Safari/iOS, Firefox, real Android devices, screen readers, and a live GitHub Pages deployment. Please open every tool on your own phone after publishing.
