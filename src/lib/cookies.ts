// The cookie choice and the optional cookies that depend on it. Nothing here is sent anywhere.
export type Optional = 'statistics' | 'marketing';
export const optional: Optional[] = ['statistics', 'marketing'];

const CHOICE = 'cookie_choice';
const HALF_A_YEAR = 60 * 60 * 24 * 182;

/** Cookie that belongs to each optional group. */
const names: Record<Optional, string> = { statistics: 'page_views', marketing: 'came_from' };

const read = (name: string) =>
  document.cookie.split('; ').find((cookie) => cookie.startsWith(`${name}=`))?.slice(name.length + 1);

const write = (name: string, value: string, seconds = HALF_A_YEAR) => {
  document.cookie = `${name}=${value}; max-age=${seconds}; path=${import.meta.env.BASE_URL}; samesite=lax`;
};

/** The groups that were accepted, or undefined when nothing has been chosen yet. */
export function readChoice() {
  const saved = read(CHOICE);
  return saved === undefined ? undefined : optional.filter((group) => saved.split('.').includes(group));
}

/** Saves the choice and deletes the cookies of every group that was turned off. */
export function saveChoice(accepted: Optional[]) {
  write(CHOICE, accepted.join('.') || 'none');
  for (const group of optional) {
    if (!accepted.includes(group)) write(names[group], '', 0);
  }
  setOptional();
}

let counted = false;

/** Sets the cookies of the accepted groups. A page is counted once, even if the choice changes on it. */
export function setOptional() {
  const accepted = readChoice() ?? [];
  if (accepted.includes('statistics') && !(counted && read(names.statistics))) {
    write(names.statistics, String((Number(read(names.statistics)) || 0) + 1));
    counted = true;
  }
  if (accepted.includes('marketing') && !read(names.marketing)) {
    const source = new URLSearchParams(location.search).get('utm_source');
    write(names.marketing, encodeURIComponent(source?.slice(0, 60) || 'direct'));
  }
}
