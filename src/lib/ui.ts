// Small DOM helpers shared by the forms and the panel.

type Props = Record<string, string | boolean | ((event: Event) => void)>;

/** Creates an element. Text is always added as text, never as markup. */
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: (Node | string)[]) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (typeof value === 'function') node.addEventListener(name, value);
    else if (typeof value === 'boolean') node.toggleAttribute(name, value);
    else node.setAttribute(name, value);
  }
  node.append(...children);
  return node;
}

export const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

export const money = (amount: number) =>
  amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

/** Formats YYYY-MM-DD as, for example, "Mar 2, 2026". */
export function longDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export const values = (form: HTMLFormElement) =>
  Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value)]));

export type Errors = Record<string, string | false | undefined>;

/** Shows a message under each invalid field. Returns true when there are none. */
export function check(form: HTMLFormElement, errors: Errors) {
  let first: HTMLElement | undefined;
  for (const [name, message] of Object.entries(errors)) {
    const field = form.elements.namedItem(name) as HTMLElement;
    form.querySelector(`#${field.id}-error`)!.textContent = message || '';
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      first ??= field;
    } else {
      field.removeAttribute('aria-invalid');
    }
  }
  first?.focus();
  return !first;
}

export const isEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim());

export const passwordError = (text: string) => text.length < 8 && 'Use at least 8 characters.';

let toastTimer: ReturnType<typeof setTimeout>;

export function toast(message: string) {
  const box = $('#toast');
  box.textContent = message;
  box.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('visible'), 4000);
}

/** Asks before a permanent change. Resolves to true when the person confirms. */
export function confirmAction(title: string, text: string, action: string) {
  return new Promise<boolean>((resolve) => {
    const close = (answer: boolean) => { resolve(answer); dialog.close(); };
    const dialog = el('dialog', { 'aria-labelledby': 'confirm-title', 'data-testid': 'confirm-dialog', close: () => { resolve(false); dialog.remove(); } },
      el('h2', { id: 'confirm-title' }, title),
      el('p', {}, text),
      el('div', { class: 'actions' },
        el('button', { type: 'button', class: 'button danger', 'data-testid': 'confirm-yes', click: () => close(true) }, action),
        el('button', { type: 'button', class: 'button quiet', 'data-testid': 'confirm-no', click: () => close(false) }, 'Cancel')));
    document.body.append(dialog);
    dialog.showModal();
  });
}

/** Table cell. The label is shown next to the value on phones. */
export const cell = (label: string, ...children: (Node | string)[]) => el('td', { 'data-label': label }, ...children);

export const statusTag = (status: string) => el('span', { class: `status ${status.toLowerCase()}`, 'data-testid': 'status' }, status);

/** Wires a dialog's cancel button. Returns the dialog. */
export function setUpDialog(selector: string) {
  const dialog = $<HTMLDialogElement>(selector);
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  return dialog;
}
