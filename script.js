// The website works without JavaScript. This adds the compact menu and CV print button.
const toggle = document.querySelector(".menu");
const nav = document.querySelector("#navigation");
const small = window.matchMedia("(max-width: 47rem)");

function setMenu(open) {
  nav.hidden = small.matches && !open;
  toggle.hidden = !small.matches;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
setMenu(false);
small.addEventListener("change", () => setMenu(false));
toggle.addEventListener("click", () => {
  const opening = nav.hidden;
  setMenu(opening);
  if (opening) nav.querySelector("a").focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && small.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".masthead") || event.target.closest("nav a")) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".masthead")) setMenu(false);
});
const printButton = document.querySelector(".print");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}

// Keep old one-page bookmarks useful.
if (document.body.classList.contains("page-home")) {
  const formerSections = { projects:"research", experience:"leadership", media:"leadership", certificates:"academics" };
  const anchor = location.hash.slice(1);
  if (Object.hasOwn(formerSections, anchor)) location.replace(formerSections[anchor] + ".html#" + anchor);
}

// Linked originals remain accessible without JavaScript.
if (document.querySelector("[data-zoom]") && window.HTMLDialogElement) {
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.innerHTML = '<img alt=""><div><a class="under"></a><button type="button">Close ×</button></div>';
  document.body.append(viewer);
  const picture = viewer.querySelector("img");
  const original = viewer.querySelector("a");
  viewer.querySelector("button").onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  document.querySelectorAll("[data-zoom]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector("img");
      picture.src = image.src;
      picture.alt = image.alt;
      viewer.setAttribute("aria-label", image.alt);
      original.href = link.href;
      original.textContent = link.classList.contains("proof") ? "Open original PDF" : "Full photo";
      viewer.showModal();
    });
  });
}
