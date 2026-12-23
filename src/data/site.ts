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
  plan: 'M7 18.5a4 4 0 0 1-.6-7.9 5.5 5.5 0 0 1 10.6-1.4 4.7 4.7 0 0 1 0 9.3Z',
};

interface NavItem {
  id: string;
  label: string;
  href: string;
  /** Items with a list open a large menu block in the header. */
  menu?: { id: string; label: string; hint: string; icon: string; href: string }[];
}

const { lead, items } = t.services;

export const nav: NavItem[] = [
  {
    id: 'services',
    label: t.nav.services,
    href: link('/#services'),
    menu: [
      { id: 'servers', label: lead.title, hint: t.nav.hints.servers, icon: icons.servers, href: link('/services/servers/') },
      { id: 'usage', label: items.usage.title, hint: t.nav.hints.usage, icon: icons.usage, href: link('/services/usage/') },
      { id: 'invoices', label: items.invoices.title, hint: t.nav.hints.invoices, icon: icons.invoices, href: link('/services/invoices/') },
      { id: 'team', label: items.team.title, hint: t.nav.hints.team, icon: icons.users, href: link('/services/team/') },
    ],
  },
  {
    id: 'pricing',
    label: t.nav.pricing,
    href: link('/#pricing'),
    menu: plans.map((plan) => ({
      id: plan.id,
      label: t.plans[plan.id].name,
      hint: t.nav.hints.plan(plan.servers, t.format.price(plan.price.monthly)),
      icon: icons.plan,
      href: link(`/pricing/${plan.id}/`),
    })),
  },
  { id: 'questions', label: t.nav.questions, href: link('/#questions') },
  { id: 'contact', label: t.nav.contact, href: link('/#contact') },
];

/** Entries of one header menu, without the page that is open. */
export const others = (section: string, open: string) =>
  nav.find((item) => item.id === section)!.menu!.filter((entry) => entry.id !== open);

export const footer = [
  { title: t.footer.product, links: nav },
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
