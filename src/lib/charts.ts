// Two small SVG charts with a tooltip for pointer and keyboard.
import { t } from '../locales';
import { el, longDate, toDate } from './ui';

interface Point { date: string; value: number }
interface Options { format: (value: number) => string; label: string; max?: number }

const HEIGHT = 240;
const PAD = { top: 38, right: 8, bottom: 28, left: 52 };

function svg(tag: string, attributes: Record<string, string | number>, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  node.textContent = text;
  return node;
}

/** Rounds up to 1, 2, 4, 5 or 10 times a power of ten, so the axis labels stay whole. */
function niceMax(value: number) {
  const power = 10 ** Math.floor(Math.log10(Math.max(value, 4)));
  return [1, 2, 4, 5, 10].map((n) => n * power).find((n) => n >= value)!;
}

function frame(box: HTMLElement, points: Point[], { format, label, max }: Options) {
  const width = box.clientWidth;
  const top = max ?? niceMax(Math.max(...points.map((p) => p.value)));
  const band = (width - PAD.left - PAD.right) / points.length;
  const x = (i: number) => PAD.left + band * (i + 0.5);
  const y = (value: number) => HEIGHT - PAD.bottom - (value / top) * (HEIGHT - PAD.top - PAD.bottom);

  const root = svg('svg', { viewBox: `0 0 ${width} ${HEIGHT}`, height: HEIGHT, role: 'img', tabindex: 0, 'aria-label': t.usage.keys(label) });
  for (const value of [0, top / 2, top]) {
    root.append(
      svg('line', { class: 'rule', x1: PAD.left, x2: width - PAD.right, y1: y(value), y2: y(value) }),
      svg('text', { x: PAD.left - 8, y: y(value) + 4, 'text-anchor': 'end' }, format(value)));
  }
  const every = Math.ceil(points.length / Math.max(2, Math.floor(width / 90)));
  points.forEach((point, i) => {
    if (i % every === 0) {
      root.append(svg('text', { x: x(i), y: HEIGHT - 6, 'text-anchor': 'middle' }, t.format.shortDate(toDate(point.date))));
    }
  });

  const tip = el('div', { class: 'tip', role: 'status', hidden: true });
  box.replaceChildren(root, tip);

  /** Calls `mark` with the day under the pointer or keyboard, or with -1. */
  function follow(mark: (i: number) => void) {
    let current = -1;
    const show = (i: number) => {
      current = i;
      tip.hidden = i < 0;
      if (i >= 0) {
        tip.textContent = `${longDate(points[i].date)}: ${format(points[i].value)}`;
        const half = tip.offsetWidth / 2;
        tip.style.left = `${Math.min(Math.max(x(i), half), width - half)}px`;
      }
      mark(i);
    };
    const clamp = (i: number) => Math.min(Math.max(i, 0), points.length - 1);
    const point = (event: PointerEvent) => show(clamp(Math.floor((event.clientX - root.getBoundingClientRect().left - PAD.left) / band)));
    root.addEventListener('pointermove', point as EventListener);
    root.addEventListener('pointerdown', point as EventListener);
    root.addEventListener('pointerleave', () => show(-1));
    root.addEventListener('blur', () => show(-1));
    root.addEventListener('keydown', ((event: KeyboardEvent) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      show(clamp(current < 0 ? (step > 0 ? 0 : points.length - 1) : current + step));
    }) as EventListener);
  }

  return { root, x, y, band, follow };
}

export function lineChart(box: HTMLElement, points: Point[], options: Options) {
  const { root, x, y, follow } = frame(box, points, options);
  const cross = svg('line', { class: 'cross', y1: PAD.top, y2: HEIGHT - PAD.bottom, visibility: 'hidden' });
  const dot = svg('circle', { class: 'dot', r: 5 });
  root.append(cross, svg('polyline', { class: 'line', points: points.map((p, i) => `${x(i)},${y(p.value)}`).join(' ') }), dot);

  follow((i) => {
    const at = i < 0 ? points.length - 1 : i;
    dot.setAttribute('cx', String(x(at)));
    dot.setAttribute('cy', String(y(points[at].value)));
    cross.setAttribute('x1', String(x(at)));
    cross.setAttribute('x2', String(x(at)));
    cross.setAttribute('visibility', i < 0 ? 'hidden' : 'visible');
  });
  dot.setAttribute('cx', String(x(points.length - 1)));
  dot.setAttribute('cy', String(y(points[points.length - 1].value)));
}

export function barChart(box: HTMLElement, points: Point[], options: Options) {
  const { root, x, y, band, follow } = frame(box, points, options);
  const w = Math.min(band - 2, 44);
  const bars = points.map((p, i) => {
    const top = y(p.value);
    const bottom = HEIGHT - PAD.bottom;
    const r = Math.min(4, w / 2, bottom - top);
    const left = x(i) - w / 2;
    return svg('path', {
      class: 'bar',
      d: `M${left} ${bottom}V${top + r}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}V${bottom}Z`,
    });
  });
  root.append(...bars);
  follow((active) => bars.forEach((bar, i) => bar.classList.toggle('on', i === active)));
}
