/* Shared navigation and accessible media behavior for research pages. */
document.querySelectorAll("a[href]").forEach((link) => {
  const href = link.getAttribute("href") || "";
  if (!/^https?:\/\//i.test(href)) return;
  const url = new URL(href, window.location.href);
  if (url.origin === window.location.origin) return;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const projectMenu = document.querySelector(".project-menu");
document.addEventListener("click", (event) => {
  if (projectMenu && !projectMenu.contains(event.target))
    projectMenu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectMenu?.open) {
    projectMenu.open = false;
    projectMenu.querySelector("summary").focus();
  }
});

// Keep the same black-paper rendering in the enlarged view.
const viewer = document.querySelector(".figure-viewer");
if (viewer?.showModal) {
  const frame = viewer.querySelector(".figure-scroll");
  document.querySelectorAll(".figure-zoom").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector("img").cloneNode();
      image.loading = "eager";
      frame.replaceChildren(image);
      viewer.showModal();
      frame.scrollTo(0, 0);
    });
  });
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
