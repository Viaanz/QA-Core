// Site name and links. The texts are in src/locales.
import { link } from '../lib/link';
import { t } from '../locales';
import { plans } from './catalog';

const repo = 'https://github.com/Viaanz/QA-Core';

export const siteName = 'QA-Core';

/** Line drawings on a 24 by 24 grid. */
export const icons = {
  servers: 'M4 5h16v6H4ZM4 14h16v6H4ZM7.5 8h.01M7.5 17h.01',
  usage: 'M4 19V5M4 19h16M7.5 15l4-4 3 2.5L20 7.5',
  invoices: 'M6 3h12v18l-3-2-3 2-3-2-3 2ZM9.5 8h5M9.5 12h5',
  users: 'M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 20a7 7 0 0 1 14 0',
  settings: 'M4 7h8M18 7h2M4 17h2M12 17h8M15 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM9 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  message: 'M4 6h16v12H4ZM4.5 6.5 12 13l7.5-6.5',
  flag: 'M6 21V4M6 5h12l-2.5 4L18 13H6',
  plan: 'M7 18.5a4 4 0 0 1-.6-7.9 5.5 5.5 0 0 1 10.6-1.4 4.7 4.7 0 0 1 0 9.3Z',
};

export interface NavItem {
  id: 'services' | 'pricing' | 'help';
  label: string;
  href: string;
  /** Sections of the home page that belong to the item. */
  sections: string[];
  /** Links in the large block that opens under the item. */
  menu: { id: string; label: string; hint: string; icon: string; href: string }[];
}

const { servers, usage, invoices, team } = t.services;

export const nav: NavItem[] = [
  {
    id: 'services',
    label: t.nav.services,
    href: link('/services/servers/'),
    sections: ['services'],
    menu: [
      { id: 'servers', label: servers, hint: t.nav.hints.servers, icon: icons.servers, href: link('/services/servers/') },
      { id: 'usage', label: usage, hint: t.nav.hints.usage, icon: icons.usage, href: link('/services/usage/') },
      { id: 'invoices', label: invoices, hint: t.nav.hints.invoices, icon: icons.invoices, href: link('/services/invoices/') },
      { id: 'team', label: team, hint: t.nav.hints.team, icon: icons.users, href: link('/services/team/') },
    ],
  },
  {
    id: 'pricing',
    label: t.nav.pricing,
    href: link('/#pricing'),
    sections: ['pricing'],
    menu: plans.map((plan) => ({
      id: plan.id,
      label: t.plans[plan.id].name,
      hint: t.nav.hints.plan(plan.servers, t.format.price(plan.price.monthly)),
      icon: icons.plan,
      href: link(`/pricing/${plan.id}/`),
    })),
  },
  {
    id: 'help',
    label: t.nav.help,
    href: link('/#questions'),
    sections: ['questions', 'contact'],
    menu: [
      { id: 'contact', label: t.nav.contactUs, hint: t.nav.hints.contact, icon: icons.message, href: link('/#contact') },
      { id: 'demo', label: t.nav.demo, hint: t.nav.hints.demo, icon: icons.users, href: link('/login/') },
      { id: 'issues', label: t.nav.issues, hint: t.nav.hints.issues, icon: icons.flag, href: `${repo}/issues` },
    ],
  },
];

/** Entries of one header menu, without the page that is open. */
export const others = (section: string, open: string) =>
  nav.find((item) => item.id === section)!.menu.filter((entry) => entry.id !== open);

export const footer = [
  {
    title: t.footer.product,
    links: [
      ...nav.filter((item) => item.id !== 'help'),
      { label: t.nav.questions, href: link('/#questions') },
      { label: t.nav.contact, href: link('/#contact') },
    ],
  },
  {
    title: t.footer.account,
    links: [
      { label: t.footer.signIn, href: link('/login/') },
      { label: t.footer.signUp, href: link('/signup/') },
      { label: t.footer.panel, href: link('/panel/') },
    ],
  },
  {
    title: t.footer.project,
    links: [
      { label: t.footer.source, href: repo },
      { label: t.footer.changelog, href: `${repo}/blob/main/CHANGELOG.md` },
      { label: t.footer.issues, href: `${repo}/issues` },
    ],
  },
];

export const panelNav = [
  { label: t.panel.nav.servers, icon: icons.servers, href: link('/panel/') },
  { label: t.panel.nav.usage, icon: icons.usage, href: link('/panel/usage/') },
  { label: t.panel.nav.invoices, icon: icons.invoices, href: link('/panel/invoices/') },
  { label: t.panel.nav.users, icon: icons.users, href: link('/panel/users/') },
  { label: t.panel.nav.settings, icon: icons.settings, href: link('/panel/settings/') },
];
