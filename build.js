// Small static site generator. Run with "node build.js". No dependencies.
const fs = require("node:fs");
const path = require("node:path");
const { profile: p, home, academics, research, leadership } = require("./content.js");

const template = fs.readFileSync("index.html", "utf8");
const styleVersion = require("node:crypto").createHash("sha256").update(fs.readFileSync("styles.css")).digest("hex").slice(0, 10);
const escape = text => String(text ?? "").replace(/[&<>"']/g,
  c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const each = (list, render) => (list || []).map(render).join("");
const asset = value => {
  if (!value) return "";
  if (/^https:\/\//i.test(value)) return escape(new URL(value).href);
  if (!/^assets\/[\w. /-]+$/.test(value) || value.split("/").includes("..") ||
      !fs.existsSync(value) || !fs.statSync(value).isFile()) throw Error("Check the link or file: " + value);
  return escape(value);
};
const icons = {
  document: '<path d="M5 2.5h9l5 5v14H5zM14 3v5h5M8.5 12h7m-7 4h5"/>',
  graduation: '<path d="m1 9 11-5 11 5-11 5zM5 11v5q7 6 14 0v-5m3-1v6m0 1v2"/>',
  book: '<path d="M12 6C9 4 5 4 2 4v15c3 0 7 0 10 2 3-2 7-2 10-2V4c-3 0-7 0-10 2Zm0 0v15"/>',
  university: '<path d="m2 8 10-5 10 5v1H2zM5 11v7m4.6-7v7m4.8-7v7m4.6-7v7M3 19h18m-20 2h22"/>',
  medal: '<circle cx="12" cy="9" r="7"/><path d="M8 15 6 22l6-3 6 3-2-7M12 5.5l1 2.1 2.5.4-1.8 1.7.5 2.5-2.2-1.1-2.2 1.1.5-2.5L8.5 8l2.5-.4z"/>',
  location: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  globe: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.6" ry="10"/><path d="M2 12h20M4.5 6q7.5 3 15 0M4.5 18q7.5-3 15 0"/>',
  print: '<path d="M6 9V3h12v6M6 18H2V9h20v9h-4m-12-4h12v8H6zM18 11.5h.5"/>',
  people: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8m1 2a6 6 0 0 1 5 6"/>'
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
const pages = { home: "Home", academics: "Academics", research: "Research", leadership: "Leadership", cv: "Curriculum vitae" };
const href = key => (key === "home" ? "index" : key) + ".html";
const nav = key => each(Object.keys(pages).filter(k => k !== "cv"), k =>
  `<a href="${href(k)}"${key === k ? ' aria-current="page"' : ''}>${pages[k]}</a>`);
const brand = `<a class="brand" href="index.html" aria-label="${escape(p.name)} home"><span>${escape(p.initials[0])}</span><span>${escape(p.initials.slice(1))}</span></a>`;
const label = title => `<p class="label">${escape(title)}</p>`;
const links = list => each(list, link => link.url ? `<a class="under" href="${asset(link.url)}">${escape(link.label)}</a>` : "");
const documentLinks = (list, subject) => {
  const items = each(list, link => {
    if (!link.url) return "";
    if (!/\.pdf$/i.test(link.url)) return links([link]);
    return `<a href="${asset(link.url)}" type="application/pdf" aria-label="${escape(link.label)}: ${escape(subject)} (PDF)">
      ${icon("document")}<span>${escape(link.label)}</span><small>PDF</small></a>`;
  });
  return items ? `<div class="documents">${items}</div>` : "";
};

// Keep each thumbnail in the same row as its description, even when text wraps.
function record({id, title, issuer, date, photo, photoAlt, photos = [], links = []}, body = "") {
  const images = [...photos];
  const otherLinks = [];
  if (photo) images.push({src: photo, alt: photoAlt || title});
  for (const link of links) {
    const match = link.url?.match(/^assets\/documents\/(.+)\.pdf$/i);
    const preview = match && `assets/gallery/${match[1]}.webp`;
    const src = link.preview || (preview && fs.existsSync(preview) && preview);
    if (src) images.push({src, url: link.url, alt: `${link.label}: ${issuer} · ${title}`});
    else otherLinks.push(link);
  }
  return `<article class="record"${id ? ` id="${escape(id)}"` : ""}>
    ${images.length ? `<div class="thumbnails">${each(images, image =>
      `<a class="${image.url ? 'proof' : 'event-photo'}" href="${asset(image.url || image.src)}" data-zoom title="${escape(image.alt)}">
        <img src="${asset(image.src)}" alt="${escape(image.alt)}"></a>`)}</div>` : ""}
    <div class="record-copy">
      <h3>${escape(title)}</h3>
      <p class="byline">${escape(issuer)}</p>
      ${body}${documentLinks(otherLinks, title)}
    </div>
    ${date ? label(date) : ""}
  </article>`;
}
const contact = [
  p.email && `<a class="under" href="mailto:${escape(p.email)}">${escape(p.email)}</a>`,
  p.phone && `<a class="under" href="tel:${p.phone.replace(/[^+0-9]/g, "")}">${escape(p.phone)}</a>`,
  p.linkedIn && links([{label:"LinkedIn", url:p.linkedIn}]), links(p.otherLinks)
].filter(Boolean).join("");
const buttons = (items) => `<div class="actions">${each(items, ([k, glyph, title], i) =>
  `<a class="btn${i ? ' secondary' : ''}" href="${href(k)}">${icon(glyph)}${escape(title)}</a>`)}</div>`;
const intro = (key, data, glyph) => `<div class="wrap intro"><div>${label(p.name)}
  <h1>${pages[key]}</h1><p class="lead">${escape(data.introduction)}</p></div>
  <div class="emblem" aria-hidden="true">${icon(glyph)}</div></div>`;
const title = (a, b) => `<h2>${escape(a)} <em>${escape(b)}</em></h2>`;
const highlights = () => `<div class="band"><dl class="wrap highlights">
  <div>${icon("graduation")}<dt>CGPA</dt><dd>${escape(p.cgpa)}</dd></div>
  <div>${icon("medal")}<dt>Dean’s List</dt><dd>${academics.honorsTerms.length}×</dd></div>
  <div>${icon("university")}<dt>University</dt><dd>${escape(p.institution)}</dd></div>
  <div>${icon("location")}<dt>Based in</dt><dd>${escape(p.location)}</dd></div>
</dl></div>`;

function homePage() {
  const [first, ...rest] = p.name.split(" ");
  return `<section class="hero" id="home"><div class="wrap hero-inner">
    <div class="hero-text">
      ${label(p.program)}
      <h1>${escape(first)} <em>${escape(rest.join(" "))}</em></h1>
      <p class="lead">${escape(home.introduction)}</p>
      ${buttons([["academics","graduation","Academics"], ["research","book","Research"]])}
    </div>
    <img class="hero-portrait" src="${asset(home.artwork)}" alt="${escape(home.artworkAlt)}" width="1311" height="1536" fetchpriority="high">
  </div></section>
  ${highlights()}
  <section id="about" class="wrap split">
    <div><h2>${escape(home.aboutHeading)}</h2>
    ${p.photo ? `<img class="portrait" loading="lazy" src="${asset(p.photo)}" alt="${escape(p.photoAlt)}">` : ""}</div>
    <div class="prose">${each(home.paragraphs, para => `<p>${escape(para)}</p>`)}
      ${research.publications.length ? '<a class="under" href="research.html#publications">Public scholarship</a>' : ""}
      <a class="under" href="leadership.html">Leadership &amp; mentoring</a>
    </div>
  </section>`;
}

function certificates() {
  if (!academics.certificates.length) return "";
  return `<section id="certificates" class="wrap records"><h2>Certificates</h2><div class="entries">
    ${each(academics.certificates, item => record({
      ...item, links: [{url: item.file, preview: item.preview, label: "Certificate"}]
    }))}
    </div></section>`;
}

function honors() {
  const recognition = "Nazarbayev University honors students who earn a semester GPA of 3.75 or higher at a special Dean’s List ceremony.";
  const terms = academics.honorsTerms.map(({term, file, note, photos}) => ({
    photos,
    id: "deans-list-" + term.toLowerCase().replace(/\s+/g, "-"),
    title: "Dean’s List for Academic Excellence", issuer: p.institution, date: term,
    note: [recognition, !file && note].filter(Boolean).join(" "),
    links: file ? [{ label: term + " certificate", url: file }] : []
  }));
  return [...terms, ...academics.awards];
}

function courseList(courses, className = "") {
  return `<dl class="course-list ${className}">${each(courses, course => `<div class="course-row">
    <dt><span class="course-code">${escape(course.code)}</span>${course.title ? `<span class="course-name">${escape(course.title)}</span>` : ""}</dt>
    <dd class="course-grade">${escape(course.grade)}</dd>
  </div>`)}</dl>`;
}

function coursework() {
  if (!academics.semesters.length) return "";
  return `<section class="wrap split" id="coursework"><h2>Coursework</h2>
    <div class="coursework-content">
      <p class="byline">Nazarbayev University · Completed courses</p>
      ${each(academics.semesters, semester => `<article class="course-term">
        <h3>${escape(semester.term)}</h3>
        ${courseList(semester.courses)}
      </article>`)}
    </div>
  </section>`;
}

function academicPage() {
  const mandarinCourses = academics.semesters.slice().reverse()
    .flatMap(semester => semester.courses.filter(course => course.code.startsWith("CHN ")))
    .concat(academics.ongoingMandarin);
  return intro("academics", academics, "graduation") + highlights() + `
    <section class="wrap split"><h2>Education</h2><div class="entries">
      <article>${label([p.degree, p.studyPeriod].filter(Boolean).join(" · "))}<h3>${escape(p.program)} (${escape(p.abbreviation)})</h3>
      <p>${escape(p.institution)} · ${escape(p.location)}</p>
      ${academics.semesters.length ? '<p><a class="under" href="#coursework">View completed coursework &amp; grades</a></p>' : ""}</article>
    </div></section>
    <section class="wrap records" id="awards">${title("Awards &", "honors")}<div class="entries">
      ${each(honors(), award => record(award, award.note ? `<p>${escape(award.note)}</p>` : ""))}
    </div></section>
    ${certificates()}
    ${coursework()}
    <section class="wrap split">${title("Fields of", "study")}<div class="entries">
      ${each(academics.fields, f => `<article><h3>${escape(f.title)}</h3><p>${escape(f.text)}</p></article>`)}
      ${p.languages.length ? `<article id="languages"><h3>Languages</h3><p>${escape(p.languages.join(" · "))}</p>
        <h4 class="mandarin-heading byline">Mandarin coursework at Nazarbayev University</h4>
        ${courseList(mandarinCourses)}</article>` : ""}
      ${buttons([["research", "book","Explore research"]])}</div>
    </section>`;
}

function researchPage() {
  return intro("research", research, "book") + `
    ${research.publications.length ? `<section class="wrap split" id="publications">${title("Public", "scholarship")}<div class="entries">
      ${each(research.publications, pub => `<article>
        ${label(pub.outlet + " · " + pub.date)}
        <h3>${escape(pub.title)}</h3><p class="byline">${escape(pub.authors)}</p>
        <p>${escape(pub.summary)}</p>
        ${links([{label: "Read in " + pub.outlet, url:pub.url}])}
      </article>`)}
    </div></section>` : ""}
    ${research.projects.length ? `<section class="wrap split" id="projects">${title("Selected", "work")}<div class="entries">
      ${each(research.projects, work => `<article id="${escape(work.id)}">
        ${work.cover ? `<img class="cover" alt="${escape(work.coverAlt)}" src="${asset(work.cover)}">` : ""}
        ${label([work.category,work.year].filter(Boolean).join(" · "))}
        <h3 class="paper-title">${escape(work.title)}</h3>
        <p class="subtitle">${escape(work.subtitle)}</p><p class="byline">${escape(work.role)}</p>
        <p>${escape(work.description)}</p>
        ${work.details?.length ? `<details><summary><span>Project notes</span></summary>
          ${each(work.details, d => `<h4>${escape(d.heading)}</h4><p>${escape(d.text)}</p>`)}</details>` : ""}
        ${links(work.links)}</article>`)}
    </div></section>` : ""}
    ${research.questions.length ? `<section class="wrap split"><h2>${escape(research.questionsHeading)}</h2>
      <div class="entries questions">${each(research.questions, q => `<article><p>${escape(q)}</p></article>`)}</div>
    </section>` : ""}`;
}

function mediaItem(item) {
  let visual = "";
  if (item.type === "image") visual = `<a href="${asset(item.src)}"><img loading="lazy" src="${asset(item.src)}" alt="${escape(item.alt)}"></a>`;
  if (item.type === "video") visual = `<video controls preload="none" src="${asset(item.src)}" ${item.poster ? 'poster="' + asset(item.poster) + '"' : ''}>${item.captions ? `<track kind="captions" src="${asset(item.captions)}" srclang="${escape(item.captionLanguage || "en")}" label="${escape(item.captionLabel || "English")}">` : ""}</video>`;
  return `<figure>${visual}<figcaption>${item.type === "link" ? links([{url:item.url,label:item.title}]) : escape(item.title)}
    <p>${escape([item.caption,item.date].filter(Boolean).join(" · "))}</p></figcaption></figure>`;
}

function leadershipPage() {
  return intro("leadership", leadership, "people") + `
    <section class="wrap records" id="experience"><h2>Experience</h2><div class="entries">
      ${each(leadership.roles, role => record({...role, date: role.period, issuer: role.organization}, `
        ${role.description ? `<p>${escape(role.description)}</p>` : ""}
        ${role.detail ? `<p>${escape(role.detail)}</p>` : ""}
        ${role.project ? `<details><summary>${escape(role.project)}</summary><p>${escape(role.reflection)}</p></details>` : ""}`))}
    </div></section>
    ${leadership.media.length ? `<section id="media" class="wrap split"><h2>Media</h2><div class="entries">${each(leadership.media, mediaItem)}</div></section>` : ""}`;
}

function cvPage() {
  const group = (name, contents) => contents ? `<section><h2>${escape(name)}</h2><div>${contents}</div></section>` : "";
  const entry = (heading, detail, when, url, documents) => `<article>
    <div class="cv-row"><h3>${url ? `<a href="${asset(url)}">${escape(heading)}</a>` : escape(heading)}</h3>
      ${when ? `<span>${escape(when)}</span>` : ""}</div>
    <p>${escape(detail)}</p>${documentLinks(documents, heading)}</article>`;
  return `<div class="wrap resume">
    <div class="resume-top">
      <div>${label("Curriculum vitae")}<h1>${escape(p.name)}</h1><p>${escape(p.location)}</p><div class="cv-contact">${contact}</div></div>
      <div class="cv-actions">
        ${p.download ? `<a class="btn" href="${asset(p.download)}" download>${icon("document")}Download PDF</a>` : ""}
        <button class="btn secondary print" hidden>${icon("print")}Print CV</button>
      </div>
    </div>
    ${group("Education", entry(p.institution, p.program + " (" + p.abbreviation + ") · CGPA: " + p.cgpa, p.studyPeriod))}
    ${group("Experience", each(leadership.roles, role => entry(role.title, role.organization, role.period, "", role.links)))}
    ${group("Public scholarship", each(research.publications, pub => entry(pub.title, pub.authors + " · " + pub.outlet + " · " + pub.date, "", pub.url)))}
    ${group("Awards & honors", each(honors(), item => entry(item.title, item.issuer, item.date, "", item.links)))}
    ${group("Certifications", each(academics.certificates, c => entry(c.title, c.issuer, c.date, c.file)))}
    ${group("Languages", escape(p.languages.join(" · ")))}
    ${group("References", escape(p.references))}
  </div>`;
}

const bodies = { home:homePage, academics:academicPage, research:researchPage, leadership:leadershipPage, cv:cvPage };
const info = {home,academics,research,leadership};
fs.mkdirSync("dist", {recursive:true});
for (const [key, render] of Object.entries(bodies)) {
  const values = {
    title: escape(key === "home" ? p.name + " | " + p.program : pages[key] + " | " + p.name),
    description: escape(info[key]?.introduction || p.name + " · " + p.program + " · " + p.institution),
    name: escape(p.name), page: key, year: new Date().getFullYear(), styleVersion,
    cv: asset(p.cv) || href("cv"), cvCurrent: key === "cv" ? 'aria-current="page"' : '',
    brand, document: icon("document"), navigation:nav(key), body:render(),
    contact: contact ? `<div id="contact">${contact}</div>` : ""
  };
  const page = template.replace(/{{(\w+)}}/g, (_, k) => {
    if (!(k in values)) throw Error("Missing template value: " + k);
    return values[k];
  });
  fs.writeFileSync(path.join("dist", href(key)), page);
}
for (const file of ["styles.css","script.js",".nojekyll","assets"]) {
  fs.cpSync(file,path.join("dist", file),{recursive:true});
}
console.log("Built " + Object.keys(bodies).length + " HTML pages in dist/.");
