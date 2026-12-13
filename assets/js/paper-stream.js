(() => {
  const stage = document.querySelector('.paper-stage');
  if (!stage || !window.HTMLDialogElement) return;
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
  let open = false;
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
      const origin = .482 + lane * .112;
      const x = width * (origin + lane * (.125 * t + .048 * Math.sin(Math.PI * t))
        + .033 * Math.sin(t * 7 + i) * t);
      const start = (.345 - lane * .022) * width;
      const y = start + (height - start) * (.76 * t + .24 * t * t);
      const turn = -lane * 9 + 6 * Math.sin(t * 6 + i * 1.4);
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
    if (visible && !document.hidden && !paused && !over && !keyboard && !open) {
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    width = stream.clientWidth;
    height = stream.clientHeight;
    draw();
  }
  function step(direction) {
    paused = true;
    time = (Math.round(time - .63) + .63 + direction + drops.length) % drops.length;
    update();
    draw();
  }
  stage.querySelector('.paper-back').addEventListener('click', () => step(-1));
  stage.querySelector('.paper-forward').addEventListener('click', () => step(1));
  play.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  drops.forEach(drop => {
    const card = drop.nextElementSibling;
    // A falling paper passing beneath a stationary cursor must keep moving.
    drop.addEventListener('pointermove', event => {
      if (!over && event.pointerType === 'mouse') { over = true; update(); }
    });
    drop.addEventListener('pointerleave', () => { over = false; update(); });
    drop.addEventListener('focus', () => { keyboard = true; update(); });
    drop.addEventListener('blur', () => { keyboard = false; update(); });
    drop.addEventListener('pointerdown', () => { over = true; update(); });
    drop.addEventListener('pointercancel', () => { over = false; update(); });
    drop.addEventListener('click', () => {
      open = true;
      update();
      card.showModal();
    });
    card.addEventListener('close', () => {
      open = false;
      if (!drop.matches(':focus-visible')) drop.blur();
      over = false;
      update();
    });
    card.addEventListener('click', event => {
      if (event.target !== card) return;
      const bounds = card.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) card.close();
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
  stage.hidden = false;
  resize();
  update();
})();
