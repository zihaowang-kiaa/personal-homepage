(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const videos = [...document.querySelectorAll('video[data-ambient]')];
  const visible = new WeakMap();
  const manualPause = new WeakSet();
  const autoPause = new WeakSet();
  const userPlay = new WeakSet();
  const pause = video => {
    if (!video.paused) {
      autoPause.add(video);
      video.pause();
    }
  };
  const update = video => {
    if (document.hidden || !visible.get(video) || manualPause.has(video) || (preference.matches && !userPlay.has(video))) {
      pause(video);
    } else {
      video.play().catch(() => {});
    }
  };
  videos.forEach(video => {
    video.autoplay = false;
    video.muted = true;
    if (preference.matches) pause(video);
    video.addEventListener('pause', () => {
      if (autoPause.has(video)) autoPause.delete(video);
      else if (!video.ended) manualPause.add(video);
    });
    video.addEventListener('play', () => {
      manualPause.delete(video);
      if (preference.matches) userPlay.add(video);
    });
    const rect = video.getBoundingClientRect();
    visible.set(video, rect.bottom > 0 && rect.top < innerHeight);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        visible.set(entry.target, entry.isIntersecting);
        update(entry.target);
      });
    }, {threshold: .05});
    videos.forEach(video => observer.observe(video));
  }
  document.addEventListener('visibilitychange', () => videos.forEach(update));
  preference.addEventListener('change', () => {
    videos.forEach(video => userPlay.delete(video));
    videos.forEach(update);
  });
  videos.forEach(update);
})();
