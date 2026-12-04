(() => {
  const key = 'zihao-homepage-palette';
  const root = document.documentElement;
  let theme = 'blue';
  try {
    if (localStorage.getItem(key) === 'red') theme = 'red';
  } catch {}
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const host = document.querySelector('.site-nav, .project-options, .collection-options');
    if (!host) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Original red palette');
    button.innerHTML = '<span data-palette="blue" aria-hidden="true">Blue</span><span aria-hidden="true">/</span><span data-palette="red" aria-hidden="true">Red</span>';
    const reflect = () => {
      const palette = root.dataset.theme;
      button.setAttribute('aria-pressed', String(palette === 'red'));
      document.querySelectorAll('a[data-cv-blue][data-cv-red]').forEach(link => {
        link.href = palette === 'red' ? link.dataset.cvRed : link.dataset.cvBlue;
        link.setAttribute('aria-label', `Open CV (${palette === 'red' ? 'red' : 'Klein blue'})`);
      });
    };
    reflect();
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'red' ? 'blue' : 'red';
      reflect();
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
    });
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== null) return;
      root.dataset.theme = event.newValue === 'red' ? 'red' : 'blue';
      reflect();
    });
    host.append(button);
  }, { once: true });
})();
