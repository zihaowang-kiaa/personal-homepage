document.querySelectorAll(".posts-row").forEach(row => {
  const track = row.querySelector(".posts-track");
  const entries = [...track.children];
  const pager = row.querySelector(".posts-pager");
  const position = pager.querySelector(".posts-position");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let columns, pageCount, stride, current = 0;

  function reflect() {
    const page = Math.min(pageCount - 1, Math.max(0, Math.round(track.scrollLeft / stride)));
    const label = (page + 1) + " / " + pageCount;
    if (position.textContent !== label) position.textContent = label;
    current = page;
  }

  function layout() {
    const first = current * (columns || 1);
    const style = getComputedStyle(track);
    columns = Number(style.getPropertyValue("--columns")) || 1;
    pageCount = Math.ceil(entries.length / columns);
    stride = track.clientWidth + (parseFloat(style.columnGap) || 0);
    pager.hidden = pageCount <= 1 || track.scrollWidth <= track.clientWidth;
    if (pager.hidden) return;
    track.scrollLeft = Math.floor(first / columns) * stride;
    reflect();
  }

  function goTo(page, focusEntry = false) {
    const target = (page + pageCount) % pageCount;
    if (focusEntry) {
      entries[target * columns].querySelector("a").focus({ preventScroll: true });
    }
    track.scrollTo({
      left: target * stride,
      behavior: reduced.matches || Math.abs(target - current) > 1 ? "auto" : "smooth",
    });
  }

  pager.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => goTo(current + Number(button.dataset.step)));
  });
  track.addEventListener("keydown", event => {
    if (pager.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const pages = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: pageCount - 1 };
    if (!Object.hasOwn(pages, event.key)) return;
    event.preventDefault();
    goTo(pages[event.key], true);
  });
  track.addEventListener("scroll", reflect, { passive: true });
  track.classList.add("is-paged");
  layout();
  new ResizeObserver(layout).observe(track);
});
