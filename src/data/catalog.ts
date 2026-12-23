// Plans, regions, sizes and roles. Their names are in src/locales, under the same ids.
import { t, type Locale } from '../locales';

export type PlanId = keyof Locale['plans'];
export type Billing = keyof Locale['billing'];
export type Region = keyof Locale['regions'];
export type Size = keyof Locale['sizes'];
export type Role = keyof Locale['roles'];

export interface Plan {
  id: PlanId;
  /** Price in US dollars for each billing period. */
  price: Record<Billing, number>;
  servers: number;
  users: number;
}

export const plans: Plan[] = [
  { id: 'starter', price: { monthly: 9, yearly: 90 }, servers: 2, users: 1 },
  { id: 'team', price: { monthly: 49, yearly: 490 }, servers: 10, users: 5 },
  { id: 'business', price: { monthly: 199, yearly: 1990 }, servers: 50, users: 25 },
];

export const planById = (id: string) => plans.find((plan) => plan.id === id) ?? plans[0];

/** Turns a group of names from the locale into options for a select. */
export const options = (names: Record<string, string>) =>
  Object.entries(names).map(([value, label]) => ({ value, label }));

export const billingOptions = options(t.billing);

export const demo = { email: 'demo@example.com', password: 'demo1234' };
