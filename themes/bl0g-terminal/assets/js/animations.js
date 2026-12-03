(async function () {
  const prefix = 'bl0g.motion:';
  try {
    if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
      for (const key of Object.keys(sessionStorage)) {
        if (key.startsWith(prefix)) sessionStorage.removeItem(key);
      }
    }
  } catch {
    // Storage can be unavailable in restrictive browser configurations.
  }

  const main = document.querySelector('main');
  const prompt = main?.querySelector('[data-type]');
  if (!prompt || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const key = prefix + (main.id === '404' ? '404' : location.pathname);
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, 'seen');
  } catch {
    // The animation can still run without session persistence.
  }

  const text = prompt.textContent;
  const output = main.id === 'home' ? [] : Array.from(main.children)
    .filter(element => element !== prompt && element.tagName !== 'H1');
  const fetchLines = [...main.querySelectorAll('[data-fetch-line]')];
  const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

  prompt.setAttribute('aria-label', text);
  prompt.classList.toggle('typing-command', main.id !== 'home');
  for (const element of output) element.inert = true;
  if (output.length) main.classList.add('command-pending');

  try {
    prompt.textContent = '';
    for (const character of text) {
      prompt.textContent += character;
      await wait(55);
    }

    for (const line of fetchLines) {
      line.inert = true;
      line.classList.add('fetch-wait');
    }
    main.classList.remove('command-pending');
    main.classList.add('command-reveal');
    for (const element of output) element.inert = false;

    for (const line of fetchLines) {
      line.inert = false;
      line.classList.remove('fetch-wait');
      line.classList.add('fetch-line-in');
      await wait(100);
    }
  } finally {
    prompt.textContent = text;
    prompt.classList.remove('typing-command');
    main.classList.remove('command-pending');
    for (const element of [...output, ...fetchLines]) {
      element.inert = false;
      element.classList.remove('fetch-wait');
    }
  }
})();
