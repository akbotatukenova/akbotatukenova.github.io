# Akbota Tukenova · Academic portfolio

[Home](https://akbotatukenova.github.io/) · [Academics](https://akbotatukenova.github.io/academics.html) · [Research](https://akbotatukenova.github.io/research.html) · [Leadership](https://akbotatukenova.github.io/leadership.html) · [CV](https://akbotatukenova.github.io/cv.html)

## Edit on GitHub

1. Open [content.js](content.js) and click the pencil. Edit the text inside quotes. Keep commas, brackets and quotes in place.
2. Choose **Commit changes** on `main`. The [Pages workflow](https://github.com/akbotatukenova/akbotatukenova.github.io/actions) checks the files and builds the pages automatically. If the build fails the previous deployment stays live.
3. For new files, open [assets](assets/) first, then **Add file → Upload files**. Commit the upload before entering its exact, case-sensitive path in the content. Use simple names like `assets/lecture-2026.pdf`. Upload only files you want to make public.

| Change | Where to edit |
| --- | --- |
| Name, degree, CGPA, languages, location | `profile` in content.js |
| Email, phone, LinkedIn, other links or the CV PDF | `profile` — blank fields stay hidden |
| Introduction, illustration, biography and optional portrait | `home` and `profile.photo` |
| Academic interests, Dean’s List semesters, awards and certificates | `academics` |
| Publications, projects, PDFs and research questions | `research` |
| Roles, leadership projects, images, videos, interviews | `leadership` |
| Fonts, colors and spacing | First block of [styles.css](styles.css) |
| Shared labels and layout | [build.js](build.js) and [index.html](index.html) |

Copy a complete item within a list to add another. Remove the leading `//` to activate an example. Use a unique id like `education-policy` for each project. Its direct link ends in `research.html#education-policy`. Write plain text. Empty certificate and media lists do not appear on the site.

### Attach a paper, certificate or video

Upload certificates and letters to [assets/documents](assets/documents/). In `content.js`, each Dean’s List semester has its own entry in `academics.honorsTerms`. When the Fall 2026 certificate arrives, set its `file` to the uploaded path, for example `"assets/documents/deans-list-fall-2026.pdf"`. The certificate link replaces the ceremony note automatically.

For a role or other award, add a `links` list to that entry. These links appear on the relevant page and the online CV, and are hidden when printing the CV.

For example, add both files to one leadership role:
```js
links: [
  { label: "Certificate of appreciation", url: "assets/documents/ief-2026-certificate.pdf" },
  { label: "Letter of recommendation", url: "assets/documents/ief-2026-recommendation.pdf" }
]
```

Set a research project's `links` field to:
```js
links: [{ label: "Read the paper", url: "assets/paper.pdf" }]
```

In `academics.certificates`, add an item:
```js
{ title: "Certificate title", issuer: "Organization", date: "2026", preview: "assets/preview.jpg", file: "assets/certificate.pdf" }
```

For `leadership.media`, choose from the examples in content.js. Link to a video with a full HTTPS URL or use a local MP4 with an optional WebVTT caption file. Images open at full size. Paths must begin with `assets/` or `https://`.

### CV and design

**View CV** opens the HTML résumé, which updates when you change content.js. **Print CV** lets you print or save the current version. **Download PDF** links to the separately prepared, one-page public CV. Replace `assets/Akbota-Tukenova-CV.pdf` when you update your CV, or set `profile.download` to `""` to hide the download. Leave `profile.cv` blank to keep the HTML page in the navigation. The homepage count comes from `academics.honorsTerms`.

Set `--heading` and `--body` in styles.css to change fonts. For example, use `--heading: Georgia, serif;`. The Cormorant Garamond and DM Sans subsets are served locally; license notices are in assets. To replace the AI-generated illustration of Astana, edit `home.artwork` and `home.artworkAlt`.

## Local preview

Run `node build.js` with a current Node.js installation. No packages are required. Open **dist/index.html** in a browser. Rebuild after each edit. The root index.html is a template. For video captions, run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/.

GitHub Pages uses **Settings → Pages → GitHub Actions**. The workflow publishes the contents of dist only.

