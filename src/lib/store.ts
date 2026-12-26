// Browser-only data layer. Accounts live in localStorage, there is no server.
import { demo, planById, testCards, type Billing, type PlanId, type Region, type Role, type Size } from '../data/catalog';

export interface Server {
  id: string;
  name: string;
  region: Region;
  size: Size;
  stopped: boolean;
  /** Time in milliseconds when a starting server becomes ready. */
  readyAt: number;
  /** Local date, YYYY-MM-DD. */
  created: string;
}

export interface Invoice {
  id: string;
  date: string;
  plan: PlanId;
  billing: Billing;
  amount: number;
  paid: boolean;
  /** Last four digits of the test card that paid it. */
  card?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'owner' | 'active' | 'invited';
}

export interface Account {
  email: string;
  name: string;
  company: string;
  passwordHash: string;
  plan: PlanId;
  billing: Billing;
  notify: { usage: boolean; invoices: boolean };
  servers: Server[];
  invoices: Invoice[];
  users: User[];
}

type Accounts = Record<string, Account>;

const ACCOUNTS = 'qa-core:v2:accounts';
const SESSION = 'qa-core:v2:session';
export const START_TIME = 1500;
const PAYMENT_TIME = 1200;

const readAccounts = (): Accounts => JSON.parse(localStorage.getItem(ACCOUNTS) ?? '{}');
const writeAccounts = (accounts: Accounts) => localStorage.setItem(ACCOUNTS, JSON.stringify(accounts));
const normalize = (email: string) => email.trim().toLowerCase();

export const newId = () => Math.random().toString(36).slice(2, 10);

export function isoDate(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

async function hash(email: string, password: string) {
  const bytes = new TextEncoder().encode(`${normalize(email)}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function demoAccount(): Promise<Account> {
  const today = new Date();
  const server = (id: string, name: string, region: Region, size: Size, created: string, stopped = false): Server => ({
    id, name, region, size, stopped, readyAt: 0, created,
  });
  return {
    email: demo.email,
    name: 'Alex Morgan',
    company: 'Northwind Demo',
    passwordHash: await hash(demo.email, demo.password),
    plan: 'team',
    billing: 'monthly',
    notify: { usage: true, invoices: true },
    servers: [
      server('web1', 'web-01', 'warsaw', 'medium', '2026-03-02'),
      server('web2', 'web-02', 'warsaw', 'medium', '2026-03-02'),
      server('api1', 'api-01', 'frankfurt', 'large', '2026-03-09'),
      server('data', 'database', 'frankfurt', 'xlarge', '2026-03-09'),
      server('mail', 'mail-queue', 'dublin', 'small', '2026-05-18'),
      server('stag', 'staging', 'virginia', 'small', '2026-06-01', true),
    ],
    invoices: Array.from({ length: 6 }, (_, i) => {
      const date = isoDate(new Date(today.getFullYear(), today.getMonth() - i, 1));
      return {
        id: `QC-${date.slice(0, 7).replace('-', '')}`,
        date,
        plan: 'team' as const,
        billing: 'monthly' as const,
        amount: planById('team').price.monthly,
        paid: i > 0,
      };
    }),
    users: [
      { id: 'alex', name: 'Alex Morgan', email: demo.email, role: 'admin', status: 'owner' },
      { id: 'sam', name: 'Sam Rivera', email: 'sam@example.com', role: 'developer', status: 'active' },
      { id: 'kim', name: 'Kim Novak', email: 'kim@example.com', role: 'viewer', status: 'active' },
    ],
  };
}

/** Adds the demo account on the first visit. */
async function accountsWithDemo() {
  if (!readAccounts()[demo.email]) {
    const account = await demoAccount();
    writeAccounts({ ...readAccounts(), [demo.email]: account });
  }
  return readAccounts();
}

export async function signUp(data: { name: string; email: string; password: string; plan: PlanId; billing: Billing }) {
  const email = normalize(data.email);
  const passwordHash = await hash(email, data.password);
  const accounts = await accountsWithDemo();
  if (accounts[email]) return false;

  const date = isoDate();
  accounts[email] = {
    email,
    name: data.name.trim(),
    company: '',
    passwordHash,
    plan: data.plan,
    billing: data.billing,
    notify: { usage: true, invoices: true },
    servers: [],
    invoices: [{
      id: `QC-${date.slice(0, 7).replace('-', '')}`,
      date,
      plan: data.plan,
      billing: data.billing,
      amount: planById(data.plan).price[data.billing],
      paid: false,
    }],
    users: [{ id: newId(), name: data.name.trim(), email, role: 'admin', status: 'owner' }],
  };
  writeAccounts(accounts);
  localStorage.setItem(SESSION, email);
  return true;
}

export async function signIn(email: string, password: string) {
  const account = (await accountsWithDemo())[normalize(email)];
  if (!account || account.passwordHash !== (await hash(email, password))) return false;
  localStorage.setItem(SESSION, account.email);
  return true;
}

export const signOut = () => localStorage.removeItem(SESSION);

export function currentAccount(): Account | undefined {
  try {
    return readAccounts()[localStorage.getItem(SESSION) ?? ''];
  } catch {
    return undefined;
  }
}

/** Applies a change to the signed-in account and returns the saved account. */
export function update(change: (account: Account) => void): Account {
  const accounts = readAccounts();
  const account = accounts[localStorage.getItem(SESSION) ?? ''];
  if (!account) {
    // Signed out in another tab.
    location.reload();
    throw new Error('No signed-in account');
  }
  change(account);
  writeAccounts(accounts);
  return account;
}

/** Pays an invoice with a test card, after a short wait for the answer of the bank. */
export async function payInvoice(id: string, number: string) {
  await new Promise((resolve) => setTimeout(resolve, PAYMENT_TIME));
  const result = testCards.find((card) => card.number === number)?.result ?? 'declined';
  if (result === 'paid') {
    update((account) => {
      const invoice = account.invoices.find((i) => i.id === id);
      if (invoice) Object.assign(invoice, { paid: true, card: number.slice(-4) });
    });
  }
  return result;
}

export async function changePassword(current: string, next: string) {
  const account = currentAccount();
  if (!account || account.passwordHash !== (await hash(account.email, current))) return false;
  const passwordHash = await hash(account.email, next);
  update((a) => { a.passwordHash = passwordHash; });
  return true;
}

export function deleteAccount() {
  const accounts = readAccounts();
  delete accounts[localStorage.getItem(SESSION) ?? ''];
  writeAccounts(accounts);
  signOut();
}

export function serverStatus(server: Server) {
  if (server.stopped) return 'stopped';
  return Date.now() < server.readyAt ? 'starting' : 'running';
}

/** Repeatable number from 0 to 1 for a text key. */
function noise(key: string) {
  let h = 2166136261;
  for (const char of key) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
}

export interface Day { date: string; cpu: number; traffic: number }

/** Sample usage for the days before today. The same server and day always give the same numbers. */
export function usage(servers: Server[], days: number): Day[] {
  const today = new Date();
  const result: Day[] = [];
  for (let back = days; back >= 1; back -= 1) {
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);
    const date = isoDate(day);
    const active = servers.filter((server) => server.created <= date);
    if (!active.length) continue;
    const weekend = day.getDay() % 6 === 0 ? 0.6 : 1;
    const values = active.map((server) => ({
      cpu: (22 + noise(server.id) * 30 + noise(server.id + date) * 22) * weekend,
      traffic: (8 + noise(`${server.id}t`) * 26 + noise(`${date}t${server.id}`) * 14) * weekend,
    }));
    result.push({
      date,
      cpu: Math.round(values.reduce((sum, v) => sum + v.cpu, 0) / values.length),
      traffic: Math.round(values.reduce((sum, v) => sum + v.traffic, 0)),
    });
  }
  return result;
}
