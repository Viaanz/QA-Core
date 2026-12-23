// Plans, regions and sizes. Used by the pricing section and by the panel.

export type PlanId = 'starter' | 'team' | 'business';
export type Billing = 'monthly' | 'yearly';

export interface Plan {
  id: PlanId;
  name: string;
  text: string;
  /** Price in US dollars for each billing period. */
  price: Record<Billing, number>;
  servers: number;
  users: number;
  support: string;
}

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    text: 'For a first project or a side project.',
    price: { monthly: 9, yearly: 90 },
    servers: 2,
    users: 1,
    support: 'Email support',
  },
  {
    id: 'team',
    name: 'Team',
    text: 'For a product with a few people behind it.',
    price: { monthly: 49, yearly: 490 },
    servers: 10,
    users: 5,
    support: 'Email and chat support',
  },
  {
    id: 'business',
    name: 'Business',
    text: 'For several products and larger teams.',
    price: { monthly: 199, yearly: 1990 },
    servers: 50,
    users: 25,
    support: 'Phone support, day and night',
  },
];

export const planById = (id: string) => plans.find((plan) => plan.id === id) ?? plans[0];

export const regions = ['Warsaw', 'Frankfurt', 'Dublin', 'Virginia', 'Singapore'];

export const sizes = ['Small: 1 CPU, 2 GB', 'Medium: 2 CPU, 4 GB', 'Large: 4 CPU, 8 GB', 'Extra large: 8 CPU, 16 GB'];

export const roles = ['Admin', 'Developer', 'Viewer'];

export const demo = { email: 'demo@example.com', password: 'demo1234' };
