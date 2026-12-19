(() => {
  const stage = document.querySelector('.paper-stage');
  if (!stage) return;
  const exhibit = stage.closest('.paper-exhibit');
  const stream = stage.querySelector('.paper-stream');
  const drops = [...stream.querySelectorAll('.paper-tear')];
  const play = stage.querySelector('.paper-play');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 3300; // ms between papers
  const lifetime = 3.42; // measured in intervals
  let time = 2.63;
  let paused = reduced.matches;
  let over = false;
  let keyboard = false;
  let selected = 0;
  let visible = false;
  let frame, previous, width, height;

  // Each fragment gathers under the lower lid, slides, then drifts away.
  // Keep the paths separated while several papers are on the cheek.
  function draw() {
    drops.forEach((drop, i) => {
      const age = (time - i + drops.length) % drops.length;
      const t = age / lifetime;
      if (drop.hidden !== (t >= 1)) drop.hidden = t >= 1;
      if (drop.hidden) return;
      const lane = [0, -1, 1][i % 3];
      const origin = .475 + lane * .104;
      const x = width * (origin - .14 * t + lane * .036 * Math.sin(Math.PI * t)
        + .022 * Math.sin(t * 7 + i) * t);
      const start = (.408 - lane * .02) * width;
      const y = start + (height - start) * (.76 * t + .24 * t * t);
      const turn = 11 - lane * 4 + 5 * Math.sin(t * 6 + i * 1.4);
      const scale = Math.min(1, .26 + t * 6);
      drop.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%) rotate(' + turn + 'deg) scale(' + scale + ')';
      drop.style.opacity = Math.min(1, t * 16, (1 - t) * 9);
      const inert = t < .045 || t > .96;
      if (inert !== drop.inert) drop.inert = inert;
    });
  }
  function tick(now) {
    if (previous !== undefined) {
      time = (time + Math.min(80, now - previous) / interval) % drops.length;
    }
    previous = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    previous = undefined;
    play.textContent = paused ? '▶' : 'Ⅱ';
    play.setAttribute('aria-label', paused ? 'Play falling papers' : 'Pause falling papers');
    if (visible && !document.hidden && !paused && !over && !keyboard) {
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    width = stream.clientWidth;
    height = stream.clientHeight;
    draw();
  }
  function selectPaper(index) {
    if (index === selected) return;
    const last = drops[selected];
    const next = drops[index];
    last.setAttribute('aria-pressed', 'false');
    document.getElementById(last.getAttribute('aria-controls')).hidden = true;
    next.setAttribute('aria-pressed', 'true');
    document.getElementById(next.getAttribute('aria-controls')).hidden = false;
    selected = index;
  }
  function step(direction) {
    selectPaper((selected + direction + drops.length) % drops.length);
    // Bring the selected tear to the middle of its path.
    time = (selected + lifetime / 2) % drops.length;
    draw();
  }
  function openLinkedPaper() {
    const card = document.getElementById(location.hash.slice(1))?.closest('.paper-card');
    if (!card) return;
    const index = drops.findIndex(drop => drop.getAttribute('aria-controls') === card.id);
    if (index < 0) return;
    step(index - selected);
    card.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  stage.querySelector('.paper-back').addEventListener('click', () => step(-1));
  stage.querySelector('.paper-forward').addEventListener('click', () => step(1));
  play.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  drops.forEach((drop, index) => {
    // Reuse the card's actual cover, including its ink treatment and map layers.
    const paper = document.getElementById(drop.getAttribute('aria-controls'));
    const crop = paper.querySelector('.paper-cover').cloneNode(true);
    crop.classList.replace('paper-cover', 'tear-crop');
    crop.querySelectorAll('img').forEach(img => {
      img.alt = '';
      img.draggable = false;
    });
    drop.querySelector('.paper-scrap').append(crop);

    // A falling paper passing beneath a stationary cursor must keep moving.
    drop.addEventListener('pointermove', event => {
      if (!over && event.pointerType === 'mouse') { over = true; update(); }
    });
    drop.addEventListener('pointerleave', () => { over = false; update(); });
    drop.addEventListener('focus', () => { keyboard = drop.matches(':focus-visible'); update(); });
    drop.addEventListener('blur', () => { keyboard = false; update(); });
    drop.addEventListener('pointerdown', () => { over = true; update(); });
    drop.addEventListener('pointercancel', () => { over = false; update(); });
    drop.addEventListener('click', () => {
      selectPaper(index);
      if (!drop.matches(':focus-visible')) drop.blur();
      over = false;
      update();
    });
  });
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', () => {
    if (reduced.matches) { paused = true; update(); }
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(stage);
  new ResizeObserver(resize).observe(stream);
  exhibit.hidden = false;
  resize();
  window.addEventListener('hashchange', openLinkedPaper);
  openLinkedPaper();
  update();
})();
