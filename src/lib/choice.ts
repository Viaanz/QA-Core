// Turns a native select into a list with the look of the site. The select stays in the form and keeps the value.
import { el } from './ui';

export function setUpChoice(select: HTMLSelectElement) {
  const id = select.id;
  const testId = select.dataset.testid!;
  const options = [...select.options];
  let active = 0;

  const button = el('button', { type: 'button', role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': `${id}-list`, 'data-testid': testId });
  const items = options.map((option, i) =>
    el('li', { id: `${id}-${i}`, role: 'option', 'data-testid': `${testId}-option`, click: () => pick(i), pointermove: () => point(i) }, option.text));
  const list = el('ul', { id: `${id}-list`, role: 'listbox', hidden: true, 'data-testid': `${testId}-list` }, ...items);

  const label = document.querySelector(`label[for="${id}"]`);
  if (label) label.id = `${id}-label`;
  for (const part of [button, list]) {
    if (label) part.setAttribute('aria-labelledby', label.id);
    else part.setAttribute('aria-label', select.getAttribute('aria-label')!);
  }
  const description = select.getAttribute('aria-describedby');
  if (description) button.setAttribute('aria-describedby', description);

  /** Copies the value of the select to the button. */
  function show() {
    button.textContent = options[select.selectedIndex].text;
    items.forEach((item, i) => item.setAttribute('aria-selected', String(i === select.selectedIndex)));
  }

  function point(i: number) {
    active = i;
    items.forEach((item, j) => item.classList.toggle('active', i === j));
    if (!list.hidden) button.setAttribute('aria-activedescendant', items[i].id);
  }

  /** Goes to an option with a key and scrolls a long list to it. */
  function move(i: number) {
    point(i);
    items[i].scrollIntoView({ block: 'nearest' });
  }

  const closeOutside = (event: Event) => {
    if (!box.contains(event.target as Node)) setOpen(false);
  };

  function setOpen(open: boolean) {
    list.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    list.classList.remove('above');
    if (!open) {
      button.removeAttribute('aria-activedescendant');
      document.removeEventListener('click', closeOutside);
      return;
    }
    document.addEventListener('click', closeOutside);
    // The page behind a dialog cannot scroll to the list, so there it opens upwards when it would not fit. A dialog in a low window scrolls itself.
    const dialog = select.closest('dialog');
    if (dialog && getComputedStyle(dialog).overflowY === 'visible' && list.getBoundingClientRect().bottom > window.innerHeight) list.classList.add('above');
    // Safari does not focus a button that was clicked.
    button.focus();
    list.scrollIntoView({ block: 'nearest' });
    move(select.selectedIndex);
  }

  function pick(i: number) {
    setOpen(false);
    if (i === select.selectedIndex) return;
    select.selectedIndex = i;
    for (const type of ['input', 'change']) select.dispatchEvent(new Event(type, { bubbles: true }));
  }

  button.addEventListener('click', () => setOpen(Boolean(list.hidden)));
  button.addEventListener('keydown', (event) => {
    const { key } = event;
    const last = items.length - 1;
    if (list.hidden) {
      if (key !== 'ArrowDown' && key !== 'ArrowUp') return;
      setOpen(true);
    } else if (key === 'Tab') {
      return setOpen(false);
    } else if (key === 'Escape') {
      // Closes only the list, not the menu around it.
      event.stopPropagation();
      setOpen(false);
    } else if (key === 'Enter' || key === ' ') pick(active);
    else if (key === 'ArrowDown') move(Math.min(active + 1, last));
    else if (key === 'ArrowUp') move(Math.max(active - 1, 0));
    else if (key === 'Home') move(0);
    else if (key === 'End') move(last);
    else {
      // A letter goes to the next option that starts with it.
      const starts = (i: number) => options[i].text.toLowerCase().startsWith(key.toLowerCase());
      const next = [...items.keys()].map((i) => (active + 1 + i) % items.length).find(starts);
      if (next === undefined) return;
      move(next);
    }
    event.preventDefault();
  });
  // Keeps the focus on the button while an option is being clicked.
  list.addEventListener('mousedown', (event) => event.preventDefault());

  select.addEventListener('change', show);
  // The form empties its fields right after this event.
  select.form?.addEventListener('reset', () => setTimeout(show));

  // The button takes over the name of the select, so the label belongs to what is visible.
  select.id = `${id}-value`;
  select.dataset.testid = `${testId}-value`;
  select.hidden = true;
  button.id = id;
  const box = el('div', { class: 'choice' }, button, list);
  select.after(box);
  show();
}
