// Small DOM helpers shared by the forms and the panel.
import { t, type Locale } from '../locales';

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

/** Reads YYYY-MM-DD as a local date. */
export function toDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export const longDate = (date: string) => t.format.date(toDate(date));

export const values = (form: HTMLFormElement) =>
  Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value)]));

export type Errors = Record<string, string | false | undefined>;

/** Shows a message under each invalid field. Returns true when there are none. */
export function check(form: HTMLFormElement, errors: Errors) {
  let first: HTMLElement | undefined;
  for (const [name, message] of Object.entries(errors)) {
    const control = form.elements.namedItem(name) as HTMLElement;
    // A list on the page keeps its value in a hidden select, and people see the button in front of it.
    const field = control.hidden ? form.querySelector<HTMLElement>(`#${control.id.replace('-value', '')}`)! : control;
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

export const passwordError = (text: string) => text.length < 8 && t.form.passwordShort;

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
        el('button', { type: 'button', class: 'button quiet', 'data-testid': 'confirm-no', click: () => close(false) }, t.form.cancel)));
    document.body.append(dialog);
    dialog.showModal();
  });
}

/** Table cell. The label is shown next to the value on phones. */
export const cell = (label: string, ...children: (Node | string)[]) => el('td', { 'data-label': label }, ...children);

export const statusTag = (status: keyof Locale['status']) =>
  el('span', { class: `status ${status}`, 'data-testid': 'status', 'data-status': status }, t.status[status]);

/** Wires a dialog's cancel button. Returns the dialog. */
export function setUpDialog(selector: string) {
  const dialog = $<HTMLDialogElement>(selector);
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  return dialog;
}
