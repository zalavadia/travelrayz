/**
 * Home page: styled dropdown for the trip finder.
 * The native <select> stays in the form (hidden) and still carries the value,
 * so the form works the same, and without JavaScript the select is shown.
 */
(function () {
  const select = document.querySelector('.sr-finder select');
  if (!select) return;

  const oldField = select.closest('.sr-finder-field');
  const field = document.createElement('div');
  field.className = 'sr-finder-field sr-dd';
  field.innerHTML = `
    <span class="sr-dd-label" id="srDdLabel"></span>
    <button type="button" class="sr-dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="srDdList" aria-labelledby="srDdLabel srDdValue">
      <span id="srDdValue"></span><i aria-hidden="true"></i>
    </button>
    <ul class="sr-dd-list" id="srDdList" role="listbox" tabindex="-1" aria-labelledby="srDdLabel" hidden></ul>`;

  field.querySelector('.sr-dd-label').textContent = oldField.querySelector('span').textContent;
  const button = field.querySelector('.sr-dd-btn');
  const value = field.querySelector('#srDdValue');
  const list = field.querySelector('.sr-dd-list');

  const items = Array.from(select.options).map((option, i) => {
    const li = document.createElement('li');
    li.id = `srDdOpt${i}`;
    li.setAttribute('role', 'option');
    li.dataset.value = option.value;
    li.textContent = option.textContent;
    list.appendChild(li);
    return li;
  });

  select.hidden = true;
  field.appendChild(select);
  oldField.replaceWith(field);

  let active = 0;

  function sync() {
    value.textContent = select.options[select.selectedIndex].textContent;
    items.forEach((li, i) => li.setAttribute('aria-selected', String(i === select.selectedIndex)));
  }

  function highlight(i) {
    active = (i + items.length) % items.length;
    items.forEach((li, n) => li.classList.toggle('is-active', n === active));
    list.setAttribute('aria-activedescendant', items[active].id);
  }

  function open() {
    list.hidden = false;
    /* open upwards when there is not enough room underneath */
    const box = button.getBoundingClientRect();
    field.classList.toggle('is-up', window.innerHeight - box.bottom < list.offsetHeight + 24 && box.top > list.offsetHeight + 90);
    field.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    highlight(select.selectedIndex);
    list.focus({ preventScroll: true });
  }

  function close(refocus) {
    if (list.hidden) return;
    list.hidden = true;
    field.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    if (refocus) button.focus({ preventScroll: true });
  }

  function choose(i) {
    select.selectedIndex = i;
    sync();
    close(true);
  }

  button.addEventListener('click', () => (list.hidden ? open() : close(true)));
  button.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    open();
  });

  items.forEach((li, i) => {
    li.addEventListener('click', () => choose(i));
    li.addEventListener('pointermove', () => highlight(i));
  });

  list.addEventListener('keydown', (e) => {
    const moves = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: items.length - 1 };
    if (e.key in moves) {
      e.preventDefault();
      highlight(moves[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
    } else if (e.key === 'Tab') {
      close(false);
    }
  });

  document.addEventListener('pointerdown', (e) => {
    if (!field.contains(e.target)) close(false);
  });
  /* the browser can restore the old choice on Back */
  window.addEventListener('pageshow', () => { close(false); sync(); });
  sync();
})();
