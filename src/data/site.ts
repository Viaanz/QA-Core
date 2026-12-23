// Page text and links. Edit this file to change the copy on the public site.
import { link } from '../lib/link';

const repo = 'https://github.com/Viaanz/QA-Core';

export const site = {
  name: 'QA-Core',
  title: 'QA-Core: cloud servers without the guesswork',
  description: 'Create cloud servers, watch their usage and manage your team from one panel.',
  notice: 'QA-Core is a fictional cloud platform made for testing. Nothing here is hosted or sold.',
};

export const nav = [
  { label: 'Services', href: link('/#services') },
  { label: 'Pricing', href: link('/#pricing') },
  { label: 'Questions', href: link('/#questions') },
  { label: 'Contact', href: link('/#contact') },
];

export const hero = {
  title: 'Cloud servers without the guesswork',
  text: 'Pick a plan, name your server and start it. One panel shows what is running, how much it uses and what it costs.',
  primary: { label: 'Create an account', href: link('/signup/') },
  secondary: { label: 'Try the demo panel', href: link('/login/') },
};

export const services = {
  title: 'What you run on QA-Core',
  lead: {
    title: 'Servers',
    text: 'Choose a region and a size, and the server starts in seconds. Stop it when you do not need it and start it again later with the same name and settings.',
  },
  items: [
    { title: 'Usage', text: 'Processor load and traffic for every server, day by day, for the last week or month.' },
    { title: 'Invoices', text: 'One invoice per billing period, with what it covers and whether it is paid.' },
    { title: 'Team access', text: 'Invite people, choose what they can do and remove access when they leave.' },
  ],
};

export const workflow = {
  title: 'From plan to running server',
  steps: [
    { title: 'Pick a plan', text: 'Start small. You can change the plan later in settings.' },
    { title: 'Sign up', text: 'An email address and a password are enough.' },
    { title: 'Create a server', text: 'Give it a name, a region and a size.' },
    { title: 'Keep watch', text: 'Follow usage and stop or delete what you no longer need.' },
  ],
};

export const testimonials = {
  title: 'What customers say',
  note: 'Sample quotes for a fictional product.',
  items: [
    { quote: 'I created our first server before my coffee got cold.', by: 'Developer at a small shop' },
    { quote: 'I open one page and know what we pay for and why.', by: 'Finance lead at a design studio' },
    { quote: 'Adding a new teammate takes a minute, and so does removing one.', by: 'Team lead at a travel startup' },
  ],
};

export const faq = {
  title: 'Questions',
  items: [
    { q: 'Can I change my plan later?', a: 'Yes. Open settings in the panel and choose another plan. The new price applies from your next invoice.' },
    { q: 'What happens when I reach the server limit?', a: 'Your servers keep running. To add another one, delete a server or move to a larger plan.' },
    { q: 'Can I get a deleted server back?', a: 'No. Deleting is permanent, so the panel asks you to confirm it first. Stop the server if you may need it again.' },
    { q: 'Is this a real service?', a: 'No. It is a test site. Accounts and servers exist only in your browser, so do not enter a password you use elsewhere.' },
  ],
};

export const contact = {
  title: 'Contact us',
  text: 'Ask about plans, invoices or anything that does not work as you expect.',
  topics: ['Plans and pricing', 'Technical problem', 'Invoices', 'Something else'],
};

export const footer = [
  { title: 'Product', links: nav },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', href: link('/login/') },
      { label: 'Create an account', href: link('/signup/') },
      { label: 'Panel', href: link('/panel/') },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source code', href: repo },
      { label: 'Changelog', href: `${repo}/blob/main/CHANGELOG.md` },
      { label: 'Issues', href: `${repo}/issues` },
    ],
  },
];

export const panelNav = [
  { label: 'Servers', href: link('/panel/') },
  { label: 'Usage', href: link('/panel/usage/') },
  { label: 'Invoices', href: link('/panel/invoices/') },
  { label: 'Users', href: link('/panel/users/') },
  { label: 'Settings', href: link('/panel/settings/') },
];
