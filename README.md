# David Samali | Portfolio

Personal portfolio site: profile, résumé, work samples, education and contact.

Plain HTML, CSS and a few lines of JavaScript. No framework, no build step, nothing to install. Open a file, edit it, push it, and it's live.

**Live site:** `https://<your-project>.vercel.app` (update this line after the first deploy)

---

## What's in here

```
index.html            All the content. Every section is marked with a comment.
styles.css            All the styling. Colours and fonts are set once at the top.
script.js             Footer year, nav highlight, placeholder reminder.
favicon.svg           Browser tab icon.
assets/
  docs/               PDFs: résumé, transcript, recommendation letters
  img/                Images: project screenshots, optional photo
  fonts/              Archivo font files (self-hosted, no Google request)
```

---

## Still to add (optional)

- [ ] Unofficial transcript PDF in `assets/docs/`, then un-comment its line in the Documents list
- [ ] Photo at `assets/img/david.jpg`, then un-comment the `<img class="portrait">` line in Profile
- [ ] Certificate verification links (see the comment above the Certifications table)
- [ ] A general résumé without the job-specific objective, saved over `assets/docs/David-Samali-Resume.pdf`

If you ever need a visible placeholder while editing, wrap text in `<mark class="todo">...</mark>`: it shows with a yellow dashed highlight and the browser console counts them.

---

## Editing later

**Add a project:** in `index.html`, find the Work samples section, copy one whole `<article class="project">...</article>` block, paste it where you want it, and edit the text. Images go in `assets/img/`.

**Add a job:** copy one `<article class="job">` block in the Résumé section. Newest first.

**Add a certificate:** copy one `<tr>...</tr>` row in the Certifications table.

**Change colours:** edit the values under `/* Palette */` at the top of `styles.css`. Everything uses those variables.

**Feature a different project:** the black panel comes from the class `project--feature`. Move that class to whichever project should lead.

---

## Preview on your computer

Opening `index.html` directly works, but browsers block the font files from `file://`, so text falls back to Arial. For an accurate preview, run a local server from this folder:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

---

## Deploying (first time)

1. **GitHub:** create a new public repository named `portfolio`. Click *uploading an existing file*, drag in everything from this folder except `extras/` (keep the `assets` folder structure), and commit.
2. **Vercel:** go to vercel.com, choose *Continue with GitHub*, then *Add New Project*, pick the `portfolio` repository and click *Deploy*. No settings to change: it's a static site.
3. In Vercel, go to *Settings > Domains* and rename the address to something like `david-samali.vercel.app` if it's free.
4. Paste that address at the top of this README and into the About box of the GitHub repository.

If the repository gets a different name than `portfolio`, update the "Source code" link in the Work samples section.

## Updating (every time after)

Edit files on GitHub (pencil icon) or push from your computer. Vercel redeploys automatically within a minute. Every pull request also gets its own preview link, so you can check a change before it goes live.

Moving away from Vercel later? Any static host works as is: GitHub Pages, Netlify, Cloudflare Pages, or an S3 bucket behind CloudFront. If you move, update the four stops in the "How this page reached you" strip at the top of `index.html`.
