// Site name and links. The texts are in src/locales.
import { link } from '../lib/link';
import { t } from '../locales';
import { plans } from './catalog';

const repo = 'https://github.com/Viaanz/QA-Core';

export const siteName = 'QA-Core';

interface NavItem {
  id: string;
  label: string;
  href: string;
  /** Items with a list open a dropdown menu in the header. */
  menu?: { id: string; label: string; hint: string; href: string }[];
}

const { lead, items } = t.services;

export const nav: NavItem[] = [
  {
    id: 'services',
    label: t.nav.services,
    href: link('/#services'),
    menu: [
      { id: 'servers', label: lead.title, hint: t.nav.hints.servers, href: link('/#service-servers') },
      { id: 'usage', label: items.usage.title, hint: t.nav.hints.usage, href: link('/#service-usage') },
      { id: 'invoices', label: items.invoices.title, hint: t.nav.hints.invoices, href: link('/#service-invoices') },
      { id: 'team', label: items.team.title, hint: t.nav.hints.team, href: link('/#service-team') },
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
      href: link(`/#plan-${plan.id}`),
    })),
  },
  { id: 'questions', label: t.nav.questions, href: link('/#questions') },
  { id: 'contact', label: t.nav.contact, href: link('/#contact') },
];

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
  { label: t.panel.nav.servers, href: link('/panel/') },
  { label: t.panel.nav.usage, href: link('/panel/usage/') },
  { label: t.panel.nav.invoices, href: link('/panel/invoices/') },
  { label: t.panel.nav.users, href: link('/panel/users/') },
  { label: t.panel.nav.settings, href: link('/panel/settings/') },
];
