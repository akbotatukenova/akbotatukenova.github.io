/* Rendering and interactions. For ordinary edits, use content.js instead. */
(() => {
  "use strict";
  const data = window.PORTFOLIO;
  if (!data || !data.profile) {
    const notice = document.createElement("p");
    notice.className = "noscript-message";
    notice.textContent = "The portfolio content could not load. Check content.js for a missing quotation mark, comma, or bracket.";
    document.querySelector("main").prepend(notice);
    return;
  }

  const profile = data.profile;
  const byId = id => document.getElementById(id);
  const list = value => Array.isArray(value) ? value : [];
  const txt = value => value == null ? "" : String(value);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = txt(text);
    return node;
  };

  // Only permit normal web links and relative paths. No script/data URLs.
  // Relative URLs also work inside GitHub project subdirectories.
  function safeURL(value, allowEmail = false) {
    if (typeof value !== "string") return "";
    const url = value.trim();
    if (!url || /[\u0000-\u001f\u007f\\]/.test(url) || url.startsWith("//")) return "";
    if (allowEmail && /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(url)) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) && !/^https?:\/\//i.test(url)) return "";
    return url;
  }

  function link(label, url, className = "", allowEmail = false) {
    const href = safeURL(url, allowEmail);
    if (!href) return null;
    const node = el("a", className, label);
    node.href = href;
    if (!href.startsWith("#") && !href.startsWith("mailto:")) {
      node.target = "_blank";
      node.rel = "noopener noreferrer";
    }
    return node;
  }

  function tags(items) {
    const wrap = el("div", "tags");
    list(items).forEach(item => wrap.append(el("span", "tag", item)));
    return wrap;
  }

  function imageNode(src, alt, className, fallbackText = "Image unavailable") {
    const image = el("img", className);
    image.src = safeURL(src);
    image.alt = txt(alt);
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      const fallback = el("div", "image-fallback", fallbackText);
      image.replaceWith(fallback);
    }, { once: true });
    return image;
  }

  // Profile and metadata
  document.querySelectorAll("[data-bind]").forEach(node => {
    if (profile[node.dataset.bind] != null) node.textContent = txt(profile[node.dataset.bind]);
  });
  document.querySelectorAll("[data-current-year]").forEach(node => { node.textContent = new Date().getFullYear(); });
  document.title = `${txt(profile.name)} — Personal Portfolio`;
  document.querySelector('meta[name="description"]').content = txt(profile.metaDescription);
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = txt(profile.metaDescription);
  if (safeURL(profile.photo)) {
    const image = byId("profile-photo");
    image.alt = txt(profile.photoAlt || `Portrait of ${profile.name}`);
    image.style.objectPosition = txt(profile.photoPosition || "center");
    image.addEventListener("load", () => {
      image.hidden = false;
      byId("monogram-art").hidden = true;
    });
    image.addEventListener("error", () => {
      image.hidden = true;
      byId("monogram-art").hidden = false;
    });
    image.src = safeURL(profile.photo);
  }

  // Optional social links: no empty or pretend destinations.
  const email = txt(profile.email).trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const socials = [
    { label: "LinkedIn", url: profile.linkedin },
    { label: "Instagram", url: profile.instagram },
    { label: "GitHub", url: profile.github }
  ];
  socials.forEach(item => {
    const node = link(item.label, item.url);
    if (node) byId("sidebar-socials").append(node);
  });
  if (validEmail) byId("sidebar-socials").append(link("Email", `mailto:${email}`, "", true));
  if (safeURL(profile.cv)) {
    const node = byId("sidebar-cv");
    node.href = safeURL(profile.cv);
    node.target = "_blank";
    node.rel = "noopener noreferrer";
    node.hidden = false;
  }

  // About
  const about = data.about || {};
  byId("about-title").textContent = txt(about.heading);
  list(about.paragraphs).forEach(paragraph => byId("about-paragraphs").append(el("p", "", paragraph)));
  byId("education-title").textContent = txt(about.education);
  byId("education-note").textContent = txt(about.educationNote);
  list(about.interests).forEach(item => byId("interest-tags").append(el("span", "tag", item)));
  byId("languages").textContent = list(about.languages).join(" · ");

  // Experience
  list(data.experience).forEach(item => {
    const article = el("article", "experience-item");
    article.append(el("div", "experience-period", item.period));
    const body = el("div", "experience-content");
    body.append(el("h3", "", item.title), el("p", "experience-org", item.organization), el("p", "experience-description", item.description), tags(item.skills));
    article.append(body);
    byId("experience-list").append(article);
  });

  // Shared accessible detail dialog
  const dialog = byId("detail-dialog");
  let returnFocus = null;
  let menuOpen = false;
  const updateScrollLock = () => document.body.classList.toggle("modal-open", dialog.open || menuOpen);
  function openDialog(content) {
    returnFocus = document.activeElement;
    byId("dialog-content").replaceChildren(content);
    dialog.showModal();
    dialog.scrollTop = 0;
    updateScrollLock();
    byId("dialog-close").focus();
  }
  byId("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialog.querySelectorAll("video").forEach(video => video.pause());
    updateScrollLock();
    if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
  });

  function projectDialog(project) {
    const wrap = el("div");
    wrap.append(el("p", "dialog-eyebrow", `${txt(project.category)} / ${txt(project.year)}`));
    const title = el("h2", "dialog-title", project.title);
    title.id = "dialog-title";
    wrap.append(title, el("p", "dialog-subtitle", project.subtitle));
    const meta = el("div", "dialog-meta");
    meta.append(el("span", "", `Role: ${txt(project.role)}`));
    wrap.append(meta, tags(project.tags));
    if (safeURL(project.cover)) wrap.append(imageNode(project.cover, project.coverAlt || project.title, "dialog-image"));
    list(project.details).forEach(detail => {
      const section = el("section", "dialog-section");
      section.append(el("h3", "", detail.heading), el("p", "", detail.text));
      wrap.append(section);
    });
    const actions = el("div", "dialog-actions");
    list(project.links).forEach(item => {
      const node = link(`${txt(item.label)} ↗`, item.url, "button button-primary");
      if (node) actions.append(node);
    });
    if (actions.children.length) wrap.append(actions);
    openDialog(wrap);
  }

  // Project covers are original, code-generated artwork, not stock assets.
  function projectArt(project) {
    if (safeURL(project.cover)) return imageNode(project.cover, project.coverAlt || project.title, "project-cover");
    const style = ["research", "leadership", "community"].includes(project.artwork) ? project.artwork : "research";
    const art = el("div", `project-art art-${style}`);
    art.setAttribute("aria-hidden", "true");
    const meta = el("div", "art-meta");
    meta.append(el("span", "", `${txt(project.category)} / ${txt(project.year)}`), el("span", "", project.number));
    const bottom = el("div");
    bottom.append(el("p", "art-project-title", project.title), el("div", "art-project-caption", project.role));
    art.append(meta, bottom);
    return art;
  }

  function renderProjects(category = "All") {
    const projects = list(data.projects).filter(item => category === "All" || item.category === category);
    const grid = byId("project-grid");
    grid.replaceChildren();
    projects.forEach(project => {
      const card = el("article", "project-card");
      const coverButton = el("button", "project-art-button");
      coverButton.type = "button";
      coverButton.setAttribute("aria-label", `Read about ${txt(project.title)}`);
      coverButton.append(projectArt(project));
      coverButton.addEventListener("click", () => projectDialog(project));
      const info = el("div", "project-info");
      info.append(el("p", "project-category", `${txt(project.category)} · ${txt(project.year)}`));
      const top = el("div", "project-top");
      const titleHeading = el("h3");
      titleHeading.style.marginBottom = "0";
      const title = el("button", "project-title-button", project.title);
      title.type = "button";
      title.addEventListener("click", () => projectDialog(project));
      titleHeading.append(title);
      const open = el("button", "project-open", "↗");
      open.type = "button";
      open.setAttribute("aria-label", `Open ${txt(project.title)}`);
      open.addEventListener("click", () => projectDialog(project));
      top.append(titleHeading, open);
      info.append(top, el("p", "project-description", project.description), tags(project.tags));
      card.append(coverButton, info);
      grid.append(card);
    });
    if (!projects.length) grid.append(el("p", "empty-list", "New projects will appear here soon."));
    byId("project-status").textContent = `${projects.length} ${category === "All" ? "" : category + " "}project${projects.length === 1 ? "" : "s"} shown.`;
  }

  const categories = [...new Set(["All", ...list(data.projectCategories), ...list(data.projects).map(p => p.category).filter(Boolean)])];
  categories.forEach(category => {
    const button = el("button", "filter-button", category);
    button.type = "button";
    button.setAttribute("aria-pressed", String(category === "All"));
    button.addEventListener("click", () => {
      byId("project-filters").querySelectorAll("button").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      renderProjects(category);
    });
    byId("project-filters").append(button);
  });
  renderProjects();

  function openImage(titleText, src, alt, subtitle = "") {
    const wrap = el("div");
    const title = el("h2", "dialog-title", titleText);
    title.id = "dialog-title";
    wrap.append(title);
    if (subtitle) wrap.append(el("p", "dialog-subtitle", subtitle));
    wrap.append(imageNode(src, alt, "dialog-image"));
    openDialog(wrap);
  }

  // Certificates
  list(data.certificates).forEach(item => {
    const card = el("article", "certificate-card");
    const previewURL = safeURL(item.preview);
    const preview = el(previewURL ? "button" : "div", "certificate-preview");
    if (previewURL) {
      preview.type = "button";
      preview.setAttribute("aria-label", `Preview ${txt(item.title)}`);
      preview.append(imageNode(previewURL, `Certificate: ${txt(item.title)}`, ""));
      preview.addEventListener("click", () => openImage(item.title, previewURL, `Certificate: ${txt(item.title)}`, item.issuer));
    } else {
      const paper = el("div", "certificate-paper");
      paper.setAttribute("aria-hidden", "true");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 32 32");
      svg.setAttribute("fill", "none");
      svg.setAttribute("class", "certificate-icon");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M16 3l3 2 4 .5.5 4 2 3-2 3-.5 4-4 .5-3 2-3-2-4-.5-.5-4-2-3 2-3 .5-4 4-.5 3-2ZM11 23l-1 7 6-3 6 3-1-7M12 13l3 3 5-6");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "1.2");
      svg.append(path);
      paper.append(svg, el("span", "", item.placeholder ? "Your next milestone" : "Certificate"), el("div", "certificate-rule"), el("small", "", item.placeholder ? "A space for your achievement" : item.issuer));
      preview.append(paper);
    }
    const body = el("div", "certificate-info");
    body.append(el("h3", "", item.title), el("p", "", `${txt(item.issuer)} · ${txt(item.date)}`));
    if (item.placeholder) body.append(el("span", "placeholder-badge", "Placeholder"));
    else {
      const file = link("View credential ↗", item.file, "certificate-link");
      if (file) body.append(file);
    }
    card.append(preview, body);
    byId("certificate-grid").append(card);
  });

  // Media: images open in a dialog; local videos use native controls.
  const mediaItems = list(data.media);
  if (!mediaItems.length) {
    const empty = el("div", "media-empty");
    const text = el("div");
    text.append(el("span", "mini-label", "An ongoing collection"), el("h3", "", "The next chapter is in the making."), el("p", "", "Photos, talks, and highlights will find their home here."));
    const symbol = el("span", "media-empty-symbol", "✳");
    symbol.setAttribute("aria-hidden", "true");
    empty.append(text, symbol);
    byId("media-grid").append(empty);
  }
  mediaItems.forEach(item => {
    const article = el("article", "media-item");
    if (item.type === "image" && safeURL(item.src)) {
      const button = el("button", "media-image-button");
      button.type = "button";
      button.setAttribute("aria-label", `Enlarge ${txt(item.title)}`);
      button.append(imageNode(item.src, item.alt || item.title, "media-image"));
      button.addEventListener("click", () => openImage(item.title, item.src, item.alt || item.title, item.caption));
      article.append(button);
    } else if (item.type === "video" && safeURL(item.src)) {
      const video = el("video", "media-video");
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.src = safeURL(item.src);
      if (safeURL(item.poster)) video.poster = safeURL(item.poster);
      video.setAttribute("aria-label", txt(item.title));
      if (safeURL(item.captions)) {
        const track = el("track");
        track.kind = "captions";
        track.src = safeURL(item.captions);
        track.srclang = item.captionLanguage || "en";
        track.label = item.captionLabel || "English";
        video.append(track);
      }
      video.append("Your browser does not support video playback.");
      article.append(video);
    } else if (item.type === "link") {
      const external = link("Explore this moment ↗", item.url, "media-link-panel");
      if (!external) return;
      article.append(external);
    } else return;
    article.append(el("h3", "", item.title));
    if (item.caption) article.append(el("p", "media-caption", item.caption));
    if (item.date) article.append(el("p", "media-date", item.date));
    byId("media-grid").append(article);
  });

  // Contact
  byId("contact-title").textContent = txt(profile.contactHeading);
  byId("contact-text").textContent = txt(profile.contactText);
  const contact = byId("contact-links");
  if (validEmail) contact.append(link(`${email} ↗`, `mailto:${email}`, "contact-link", true));
  const contactSocials = el("div", "contact-links");
  socials.forEach(item => {
    const node = link(`${item.label} ↗`, item.url, "contact-link");
    if (node) contactSocials.append(node);
  });
  if (safeURL(profile.cv)) contactSocials.append(link("View résumé ↓", profile.cv, "contact-link"));
  if (contactSocials.children.length) contact.append(contactSocials);
  if (!contact.children.length) contact.append(el("p", "contact-fallback", profile.contactFallback));
  byId("copyright-name").textContent = txt(data.footer?.copyrightName || profile.name);
  byId("footer-note").textContent = txt(data.footer?.note);

  // Hide optional sections and their menu links together.
  const sectionSettings = data.sections || {};
  Object.entries(sectionSettings).forEach(([id, enabled]) => {
    const section = byId(id);
    if (section && enabled === false) {
      section.hidden = true;
      const nav = document.querySelector(`[data-nav="${id}"]`);
      if (nav) nav.hidden = true;
    }
  });
  const visible = id => byId(id) && !byId(id).hidden;
  if (!visible("projects")) byId("hero-projects").hidden = true;
  if (!visible("about")) {
    byId("hero-about").hidden = true;
    byId("scroll-note").hidden = true;
  }

  // Mobile menu: background is inert while open; Escape and Tab work.
  const toggle = byId("menu-toggle");
  const sidebar = byId("sidebar");
  const scrim = byId("menu-scrim");
  const mobile = window.matchMedia("(max-width: 1000px)");
  function setMenu(open, focus = false) {
    menuOpen = Boolean(open && mobile.matches);
    toggle.setAttribute("aria-expanded", String(menuOpen));
    sidebar.classList.toggle("is-open", menuOpen);
    scrim.hidden = !menuOpen;
    sidebar.inert = mobile.matches && !menuOpen;
    byId("main").inert = menuOpen;
    updateScrollLock();
    if (focus) {
      if (menuOpen) sidebar.querySelector(".nav-link:not([hidden])").focus();
      else toggle.focus();
    }
  }
  toggle.addEventListener("click", () => setMenu(!menuOpen, true));
  scrim.addEventListener("click", () => setMenu(false, true));
  sidebar.querySelectorAll('a[href^="#"]').forEach(node => node.addEventListener("click", () => {
    const target = document.querySelector(node.getAttribute("href"));
    const wasOpen = menuOpen;
    setMenu(false);
    if (wasOpen && target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }));
  document.addEventListener("keydown", event => {
    if (!menuOpen) return;
    if (event.key === "Escape") { setMenu(false, true); event.preventDefault(); }
    if (event.key === "Tab") {
      const focusable = [toggle, ...sidebar.querySelectorAll("a[href]")].filter(node => node.getClientRects().length && !node.hidden);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { last.focus(); event.preventDefault(); }
      else if (!event.shiftKey && document.activeElement === last) { first.focus(); event.preventDefault(); }
    }
  });
  mobile.addEventListener("change", () => setMenu(false));
  setMenu(false);

  // Active section in the sidebar; scheduled once per animation frame.
  const navLinks = [...document.querySelectorAll(".nav-link")].filter(node => !node.hidden);
  const sections = [...document.querySelectorAll("main > section[id]")].filter(node => !node.hidden);
  let scrollTick = false;
  function updateActiveSection() {
    const marker = mobile.matches ? 140 : 150;
    let current = "home";
    sections.forEach(section => { if (section.getBoundingClientRect().top <= marker) current = section.id; });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = sections.at(-1)?.id || "home";
    navLinks.forEach(node => {
      const active = node.getAttribute("href") === `#${current}`;
      node.classList.toggle("active", active);
      if (active) node.setAttribute("aria-current", "location");
      else node.removeAttribute("aria-current");
    });
    scrollTick = false;
  }
  window.addEventListener("scroll", () => {
    if (!scrollTick) { window.requestAnimationFrame(updateActiveSection); scrollTick = true; }
  }, { passive: true });
  window.addEventListener("resize", updateActiveSection);
  updateActiveSection();
})();
