(function () {
  const search = document.getElementById('search');
  const clear = document.getElementById('clearSearch');
  const toggle = document.getElementById('tagToggle');
  const options = document.getElementById('tagOptions');
  const label = document.getElementById('tagLabel');
  const count = document.getElementById('count');
  const toolbar = search.closest('.toolbar');
  const choices = [...options.querySelectorAll('button')];
  const rows = [...document.querySelectorAll('#rows tr')].map(row => ({
    row,
    text: row.querySelector('.post-info').textContent.toLocaleLowerCase(),
    tags: [...row.querySelectorAll('[data-tag]')].map(button => {
      button.disabled = false;
      button.addEventListener('click', () => selectTag(button.dataset.tag));
      return button.dataset.tag;
    }),
  }));
  let tag = '';

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    for (const post of rows) {
      const text = [post.text, ...post.tags].join(' ').toLocaleLowerCase();
      post.row.hidden = !text.includes(query) || Boolean(tag && !post.tags.includes(tag));
      if (!post.row.hidden) visible++;
    }

    clear.hidden = !search.value;
    label.textContent = tag || 'all tags';
    count.textContent = visible === 0 ? '0 files found — no matching posts' : `${visible} file(s) found`;
    for (const choice of choices) {
      const selected = choice.dataset.tag === tag;
      choice.setAttribute('aria-pressed', String(selected));
      choice.lastElementChild.textContent = selected ? '✓' : '';
    }
  }

  function setOpen(open) {
    options.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }

  function selectTag(value) {
    tag = value;
    setOpen(false);
    toggle.focus();
    render();
  }

  for (const choice of choices) {
    choice.addEventListener('click', () => selectTag(choice.dataset.tag));
  }
  toggle.addEventListener('click', () => setOpen(options.hidden));
  document.addEventListener('click', event => {
    if (!event.target.closest('.tag-picker')) setOpen(false);
  });
  toolbar.addEventListener('keydown', event => {
    if (!event.target.closest('.tag-picker')) return;
    if (event.key === 'Escape' && !options.hidden) {
      event.preventDefault();
      setOpen(false);
      toggle.focus();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = choices.indexOf(document.activeElement);
    const last = choices.length - 1;
    setOpen(true);
    let next = 0;
    if (event.key === 'End') next = last;
    if (event.key === 'ArrowDown' && index >= 0) next = (index + 1) % choices.length;
    if (event.key === 'ArrowUp') next = index <= 0 ? last : index - 1;
    choices[next].focus();
  });
  toolbar.addEventListener('focusout', event => {
    if (!event.relatedTarget?.closest('.tag-picker')) setOpen(false);
  });
  search.addEventListener('input', render);
  clear.addEventListener('click', () => {
    search.value = '';
    search.focus();
    render();
  });

  toolbar.hidden = false;
  render();
})();
