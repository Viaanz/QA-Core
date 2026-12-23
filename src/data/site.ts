// Site name and links. The texts are in src/locales.
import { link } from '../lib/link';
import { t } from '../locales';

const repo = 'https://github.com/Viaanz/QA-Core';

export const siteName = 'QA-Core';

export const nav = [
  { label: t.nav.services, href: link('/#services') },
  { label: t.nav.pricing, href: link('/#pricing') },
  { label: t.nav.questions, href: link('/#questions') },
  { label: t.nav.contact, href: link('/#contact') },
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
