# Akbota — Personal Portfolio

A refined, responsive portfolio with a fixed desktop sidebar, mobile navigation, project case studies, certificates, and a media collection. Warm ivory, deep burgundy, and classic editorial type. Built with plain HTML, CSS, and JavaScript: no package manager, framework, subscription, or build installation is required.

## Start with these files

| What to change | File |
| --- | --- |
| Name, biography, education, contact links, résumé | `content.js` → `profile` and `about` |
| Experience, project cards, and case studies | `content.js` → `experience` and `projects` |
| Certificates and verification links | `content.js` → `certificates` |
| Photos, videos, article links | `content.js` → `media` |
| Show or hide a whole section | `content.js` → `sections` |
| Fonts, colors, type sizes, spacing | Variables at the top of `styles.css` |
| Section titles, menu wording, small interface labels | `index.html` |
| Programmatic empty-state messages | `script.js` |
| Your photos, PDFs, videos, and custom fonts | `assets/` |

The starting biography and projects are a draft based on the supplied background. Review the wording before making it public. Certificate entries are **explicitly labeled placeholders**, not claimed credentials. No portrait, email address, CV, or personal social URL has been invented. Blank contact links are automatically hidden.

## 1. Edit your text and links

Open `content.js`. Change the text inside quotation marks and keep the surrounding punctuation:

```js
name: "Akbota Tukenova",
email: "your-real-email@example.com",
linkedin: "https://www.linkedin.com/in/your-real-profile/",
cv: "assets/akbota-cv.pdf",
```

Keep unavailable links as `""`. Plain text is displayed as text, so you do not need HTML. Use `\"` if a quotation mark must appear inside a quoted sentence, or use curly quotation marks instead. A missing comma or quotation mark can prevent the content from loading; the GitHub workflow checks for syntax errors before publishing.

## 2. Add your portrait

1. Put a photo named `portrait.jpg` inside `assets/`.
2. In `content.js`, change `photo: ""` to `photo: "assets/portrait.jpg"`.
3. Update `photoAlt` with a short description.
4. Adjust `photoPosition` if necessary: `"center 35%"` moves the crop toward the top.

Without a photo, the designed monogram appears. If a photo path is wrong, the monogram remains visible. Use an image around 900–1200 pixels wide and compress it for a faster site.

## 3. Change fonts and colors

Edit the first block of `styles.css`:

```css
:root {
  --font-heading: Georgia, "Times New Roman", serif;
  --font-body: "Helvetica Neue", Arial, sans-serif;
  --color-burgundy: #542b3b;
  --color-paper: #f8f5ef;
  --color-sidebar: #f0ece4;
}
```

The initial fonts are system fonts; the site makes no external font requests. To use your own licensed `.woff2` font, add the file to `assets/`, place this above `:root`, and update the variable:

```css
@font-face {
  font-family: "My Serif";
  src: url("assets/my-serif.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
/* In :root: --font-heading: "My Serif", Georgia, serif; */
```

If you want a true italic style, add a separate italic `@font-face` with the appropriate font file. Otherwise the browser will synthesize italics.

## 4. Add a project

Copy one object inside the `projects` list, then change its fields. Use a unique `id`. Clicking the artwork, title, or arrow opens the case study.

```js
{
  id: "my-new-project",
  category: "Academic",
  number: "04",
  title: "A meaningful title",
  subtitle: "The project in one line",
  description: "A short overview for the card.",
  role: "My actual contribution",
  year: "2026",
  cover: "assets/my-project.jpg",
  coverAlt: "Description of the cover image",
  artwork: "research",
  tags: ["Research", "Communication"],
  details: [
    { heading: "The challenge", text: "What question or need did you address?" },
    { heading: "My contribution", text: "Describe your own work clearly." },
    { heading: "The outcome", text: "Describe a real result or a reflection." }
  ],
  links: [
    { label: "View presentation", url: "assets/my-presentation.pdf" },
    { label: "Visit project", url: "https://example.com" }
  ]
},
```

Leave `cover: ""` to use one of the original built-in covers: `research`, `leadership`, or `community`. New categories are picked up automatically. Put categories in `projectCategories` if you want to control their order. Every project also appears under “All”.

## 5. Add a real certificate

Replace a placeholder inside `certificates`:

```js
{
  title: "Actual certificate title",
  issuer: "Actual issuing organization",
  date: "October 2026",
  preview: "assets/certificate-preview.jpg",
  file: "assets/certificate.pdf",
  placeholder: false
},
```

The preview opens at a larger size. `file` can instead be an official verification URL. A PDF is linked directly; use a JPG, PNG, or WebP for its preview. If you have no certificates to show yet, set `certificates: false` under `sections`.

## 6. Add photos, video, and articles

Put one or more objects inside the `media` array. Keep a comma between objects.

```js
media: [
  {
    type: "image",
    src: "assets/event-photo.jpg",
    alt: "Describe what is in the photograph",
    title: "An event worth remembering",
    caption: "A short caption with context.",
    date: "October 2026"
  },
  {
    type: "video",
    src: "assets/my-talk.mp4",
    poster: "assets/my-talk-cover.jpg",
    captions: "assets/my-talk-en.vtt",
    captionLanguage: "en",
    captionLabel: "English",
    title: "A conversation that mattered",
    caption: "A little context for the talk.",
    date: "2026"
  },
  {
    type: "link",
    url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
    title: "Watch the full conversation",
    caption: "An external video or article opens in a new tab.",
    date: "2026"
  }
],
```

Omit optional fields you do not need. Local videos use native controls, do not autoplay, and can accept WebVTT captions. Use external links for large videos instead of storing them in the repository. Relative paths such as `assets/file.pdf` work on both a GitHub account site and a project site. Paths and filenames are case-sensitive when hosted.

## 7. Preview locally

You can double-click `index.html` for a quick preview; its content scripts do not use a local JSON fetch. A local web server is better for checking video and caption files:

```bash
python3 -m http.server 8000
```

Run this inside the website folder, then open `http://localhost:8000`. Stop the server with Ctrl+C. No Node installation is needed for the website itself.

## 8. Publish on GitHub Pages

The supplied workflow follows GitHub’s documented Pages deployment pattern:

1. Create an empty **public** repository in your GitHub account, for example `personal-portfolio`. Public repositories support Pages on GitHub Free.
2. Upload the website files to the repository root. Include the entire `assets` folder and the hidden `.github/workflows/pages.yml` file. Do not upload the enclosing `akbota-portfolio` folder as an extra directory.
3. Use `main` as the branch name, as configured in the workflow.
4. In the repository, open **Settings → Pages → Build and deployment → Source**, and choose **GitHub Actions**.
5. Open **Actions → Publish portfolio to GitHub Pages → Run workflow** if the upload happened before Pages was enabled.
6. Wait for the workflow to finish successfully. The deployment summary and Pages settings will show your actual website URL.

Future commits to `main` automatically republish the site. Only the public website files are packaged into the deployment; this guide and workflow configuration are excluded from the website artifact.

If you prefer branch publishing, choose **Deploy from a branch → main → /(root)** in Pages settings and remove `.github/workflows/pages.yml` to avoid running both deployment methods. The `.nojekyll` file supports serving this plain static site directly.

Official references:
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Edit directly on GitHub

Open `content.js` or `styles.css` in your repository, click the pencil icon, make your edit, and commit to `main`. The workflow republishes automatically. To add media, use **Add file → Upload files**, upload into `assets/`, then reference the exact filename in `content.js`.

## Features and limits

- Responsive desktop, tablet, and mobile layouts.
- Working project filters and keyboard-accessible case-study dialogs.
- Mobile menu with focus management, Escape support, and a background overlay.
- Active section navigation, visible keyboard focus, a skip link, and reduced-motion support.
- Certificate previews, linked PDFs, photo enlargement, and native video playback.
- Optional contact and résumé links; no fake form or backend.
- Basic page metadata updates from `content.js`. For social crawlers that do not run JavaScript, also update the title and description in the `index.html` head.
- Changing initials in `content.js` updates the page monograms. Edit `assets/favicon.svg` separately to change the browser icon initials.
- Content is published only when committed/uploaded. This site has no online admin panel or visitor uploads.

Keep the original folder as your source, and retain a copy of your real media files. Replace the draft copy with your preferred final wording whenever you are ready.
