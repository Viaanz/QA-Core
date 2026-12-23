// Every English text on the site. Values in functions come from the data, so
// each language can order words and handle plurals its own way.
const money = (amount: number, digits = 2) =>
  amount.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits });

const users = (n: number) => (n === 1 ? '1 user' : `${n} users`);
const toAddMore = (full: boolean) => (full ? ' To add more, change the plan in settings.' : '');

export default {
  /** Language code for the page and for sorting. */
  lang: 'en',
  /** Name in the language menu. */
  name: 'English',

  format: {
    money,
    /** Price without cents, for the pricing section. */
    price: (amount: number) => money(amount, 0),
    number: (value: number) => value.toLocaleString('en-US'),
    percent: (value: number) => `${value}%`,
    gigabytes: (value: number) => `${value.toLocaleString('en-US')} GB`,
    date: (date: Date) => date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    shortDate: (date: Date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  },

  site: {
    title: 'QA-Core: cloud servers without the guesswork',
    description: 'Create cloud servers, watch their usage and manage your team from one panel.',
    notice: 'QA-Core is a fictional cloud platform made for testing. Nothing here is hosted or sold.',
    skip: 'Skip to content',
  },

  header: {
    label: 'Main',
    menu: 'Menu',
    language: 'Language',
    signIn: 'Sign in',
    signUp: 'Create account',
    panel: 'Open panel',
    signOut: 'Sign out',
  },

  nav: {
    services: 'Services',
    pricing: 'Pricing',
    questions: 'Questions',
    contact: 'Contact',
    /** Short descriptions in the dropdown menus. */
    hints: {
      servers: 'Create, stop and start servers',
      usage: 'Processor load and traffic',
      invoices: 'What you pay for and when',
      team: 'People and what they can do',
      plan: (servers: number, price: string) => `Up to ${servers} servers, ${price} per month`,
    },
  },

  footer: {
    product: 'Product',
    account: 'Account',
    project: 'Project',
    signIn: 'Sign in',
    signUp: 'Create an account',
    panel: 'Panel',
    source: 'Source code',
    changelog: 'Changelog',
    issues: 'Issues',
    top: 'Back to top',
  },

  newsletter: {
    title: 'News from the clouds',
    text: 'One short email a month about new regions and features.',
    submit: 'Subscribe',
    done: (email: string) => `Thank you. ${email} is on the list. This is a test site, so no email will arrive.`,
  },

  hero: {
    title: 'Cloud servers without the guesswork',
    text: 'Pick a plan, name your server and start it. One panel shows what is running, how much it uses and what it costs.',
    signUp: 'Create an account',
    signIn: 'Sign in',
    picture: 'A city at night whose towers are server racks, with the moon behind them',
  },

  services: {
    title: 'What you run on QA-Core',
    lead: {
      title: 'Servers',
      heading: 'All your servers on one list',
      text: 'After you sign in, the panel shows where each server stands, how big it is and whether it is running. Start, stop or delete any of them from there.',
      caption: 'Example from the panel',
      demo: 'Try it on the demo account',
      sample: 'Sample server list',
    },
    items: {
      usage: { title: 'Usage', text: 'Processor load and traffic for every server, day by day, for the last week or month.' },
      invoices: { title: 'Invoices', text: 'One invoice per billing period, with what it covers and whether it is paid.' },
      team: { title: 'Team access', text: 'Invite people, choose what they can do and remove access when they leave.' },
    },
  },

  workflow: {
    title: 'From plan to running server',
    steps: [
      { title: 'Pick a plan', text: 'Start small. You can change the plan later in settings.' },
      { title: 'Sign up', text: 'An email address and a password are enough.' },
      { title: 'Create a server', text: 'Give it a name, a region and a size.' },
      { title: 'Keep watch', text: 'Follow usage and stop or delete what you no longer need.' },
    ],
  },

  pricing: {
    title: 'Pricing',
    previous: 'Previous plan',
    next: 'Next plan',
    period: 'Billing period',
    monthly: 'Monthly',
    yearly: 'Yearly, two months free',
    per: { monthly: 'per month', yearly: 'per year' },
    servers: (n: number) => `Up to ${n} servers`,
    users: (n: number) => (n === 1 ? '1 user' : `Up to ${n} users`),
    choose: (plan: string) => `Choose ${plan}`,
  },

  plans: {
    starter: { name: 'Starter', text: 'For a first project or a side project.', support: 'Email support' },
    team: { name: 'Team', text: 'For a product with a few people behind it.', support: 'Email and chat support' },
    business: { name: 'Business', text: 'For several products and larger teams.', support: 'Phone support, day and night' },
  },

  testimonials: {
    title: 'What customers say',
    close: 'Close',
    note: 'Sample quotes for a fictional product.',
    items: [
      { quote: 'I created our first server before my coffee got cold.', by: 'Developer at a small shop' },
      { quote: 'I open one page and know what we pay for and why.', by: 'Finance lead at a design studio' },
      { quote: 'Adding a new teammate takes a minute, and so does removing one.', by: 'Team lead at a travel startup' },
    ],
  },

  questions: {
    title: 'Questions',
    items: [
      { q: 'Can I change my plan later?', a: 'Yes. Open settings in the panel and choose another plan. The new price applies from your next invoice.' },
      { q: 'What happens when I reach the server limit?', a: 'Your servers keep running. To add another one, delete a server or move to a larger plan.' },
      { q: 'Can I get a deleted server back?', a: 'No. Deleting is permanent, so the panel asks you to confirm it first. Stop the server if you may need it again.' },
      { q: 'Is this a real service?', a: 'No. It is a test site. Accounts and servers exist only in your browser, so do not enter a password you use elsewhere.' },
    ],
  },

  contact: {
    title: 'Contact us',
    text: 'Ask about plans, invoices or anything that does not work as you expect.',
    topic: 'Topic',
    topics: ['Plans and pricing', 'Technical problem', 'Invoices', 'Something else'],
    message: 'Message',
    submit: 'Send message',
    done: 'The form is correct. This is a test site, so no message was sent.',
  },

  /** Labels and messages shared by several forms. */
  form: {
    name: 'Name',
    email: 'Email',
    password: 'Password',
    plan: 'Plan',
    billing: 'Billing period',
    cancel: 'Cancel',
    passwordHint: 'At least 8 characters.',
    nameMissing: 'Enter your name.',
    emailInvalid: 'Enter an email address like name@example.com.',
    passwordShort: 'Use at least 8 characters.',
    messageShort: 'Write at least 10 characters.',
  },

  billing: { monthly: 'Monthly', yearly: 'Yearly' },

  signIn: {
    title: 'Sign in',
    text: (email: string, password: string) => `To look around, use the demo account: ${email}, password ${password}.`,
    submit: 'Sign in',
    fillDemo: 'Fill in demo account',
    noAccount: 'No account yet?',
    signUp: 'Create one',
    passwordMissing: 'Enter your password.',
    wrong: 'The email or password is wrong.',
    blocked: 'This browser blocks storage for the site, so signing in does not work here.',
  },

  signUp: {
    title: 'Create an account',
    text: 'This is a test site. The account stays in this browser, so do not use a password from another site.',
    price: { monthly: (price: string) => `${price} per month`, yearly: (price: string) => `${price} per year` },
    terms: 'I understand this is a test service',
    submit: 'Create account',
    hasAccount: 'Already have an account?',
    signIn: 'Sign in',
    termsMissing: 'Tick the box to continue.',
    emailTaken: 'An account with this email already exists.',
    blocked: 'This browser blocks storage for the site, so accounts do not work here.',
  },

  notFound: {
    title: 'Page not found',
    heading: 'This page does not exist',
    text: 'The address may be mistyped, or the page may have moved.',
    home: 'Go to the home page',
  },

  panel: {
    label: 'Panel',
    signOut: 'Sign out',
    noScript: 'The panel needs JavaScript.',
    actions: 'Actions',
    noActions: 'None',
    nav: { servers: 'Servers', usage: 'Usage', invoices: 'Invoices', users: 'Users', settings: 'Settings' },
  },

  regions: { warsaw: 'Warsaw', frankfurt: 'Frankfurt', dublin: 'Dublin', virginia: 'Virginia', singapore: 'Singapore' },

  sizes: {
    small: 'Small: 1 CPU, 2 GB',
    medium: 'Medium: 2 CPU, 4 GB',
    large: 'Large: 4 CPU, 8 GB',
    xlarge: 'Extra large: 8 CPU, 16 GB',
  },

  roles: { admin: 'Admin', developer: 'Developer', viewer: 'Viewer' },

  status: {
    running: 'Running',
    starting: 'Starting',
    stopped: 'Stopped',
    due: 'Due',
    paid: 'Paid',
    owner: 'Owner',
    active: 'Active',
    invited: 'Invited',
  },

  servers: {
    create: 'Create server',
    search: 'Search',
    status: 'Status',
    allStatuses: 'All statuses',
    sort: 'Sort by',
    sortOptions: { name: 'Name', created: 'Newest first', region: 'Region' },
    name: 'Name',
    region: 'Region',
    size: 'Size',
    created: 'Created',
    nameHint: '3 to 30 lowercase letters, digits or hyphens.',
    nameInvalid: 'Use 3 to 30 lowercase letters, digits or hyphens.',
    nameTaken: 'You already have a server with this name.',
    submit: 'Create',
    start: 'Start',
    stop: 'Stop',
    delete: 'Delete',
    startLabel: (name: string) => `Start ${name}`,
    stopLabel: (name: string) => `Stop ${name}`,
    deleteLabel: (name: string) => `Delete ${name}`,
    starting: (name: string) => `Starting ${name}`,
    stopped: (name: string) => `${name} stopped`,
    deleted: (name: string) => `${name} deleted`,
    confirmTitle: (name: string) => `Delete ${name}?`,
    confirmText: 'The server is removed for good. You cannot undo this.',
    confirm: 'Delete server',
    empty: 'You have no servers yet. Create the first one.',
    noMatch: 'No servers match these filters.',
    limit: (used: number, max: number, plan: string) =>
      `${used} of ${max} servers on the ${plan} plan.${toAddMore(used >= max)}`,
  },

  usage: {
    server: 'Server',
    allServers: 'All servers',
    period: 'Period',
    days: (n: number) => `Last ${n} days`,
    cpuTitle: 'Average processor load',
    cpuNote: 'on average',
    cpuChart: 'Average processor load per day',
    trafficTitle: 'Traffic per day',
    trafficNote: 'in total',
    keys: (chart: string) => `${chart}. Use the left and right arrow keys to read each day.`,
    showTable: 'Show the numbers in a table',
    day: 'Day',
    cpu: 'Processor',
    traffic: 'Traffic',
    sample: 'Sample data.',
    empty: 'Usage appears the day after you create a server.',
  },

  invoices: {
    status: 'Status',
    all: 'All invoices',
    number: 'Number',
    date: 'Date',
    item: 'Item',
    amount: 'Amount',
    items: { monthly: (plan: string) => `${plan} plan, monthly`, yearly: (plan: string) => `${plan} plan, yearly` },
    due: (amount: string) => `${amount} to pay`,
    allPaid: 'Everything is paid.',
    empty: 'No invoices with this status.',
    pay: 'Pay',
    payLabel: (id: string) => `Pay ${id}`,
    paid: (id: string) => `Invoice ${id} paid`,
    confirmTitle: (amount: string) => `Pay ${amount}?`,
    confirmText: (id: string) => `Invoice ${id} will be marked as paid. No money is taken.`,
    confirm: 'Pay invoice',
  },

  users: {
    invite: 'Invite user',
    name: 'Name',
    email: 'Email',
    role: 'Role',
    status: 'Status',
    emailHint: 'No email is sent from this test site.',
    submit: 'Invite',
    nameMissing: 'Enter a name.',
    emailTaken: 'This person already has access.',
    roleLabel: (name: string) => `Role of ${name}`,
    remove: 'Remove',
    removeLabel: (name: string) => `Remove ${name}`,
    invited: (name: string) => `${name} invited`,
    removed: (name: string) => `${name} removed`,
    roleChanged: (name: string, role: string) => `${name} is now ${role}`,
    confirmTitle: (name: string) => `Remove ${name}?`,
    confirmText: 'This person loses access to the panel.',
    confirm: 'Remove user',
    limit: (used: number, max: number, plan: string) => `${used} of ${users(max)} on the ${plan} plan.${toAddMore(used >= max)}`,
  },

  settings: {
    profile: 'Profile',
    company: 'Company',
    saveProfile: 'Save profile',
    profileSaved: 'Profile saved',
    planOption: (plan: string, servers: number, people: number) => `${plan}: ${servers} servers, ${users(people)}`,
    planHint: 'The new price applies from your next invoice.',
    savePlan: 'Save plan',
    planSaved: (plan: string) => `${plan} plan saved`,
    tooManyServers: (max: number, used: number) => `This plan allows ${max} servers and you have ${used}. Delete some first.`,
    tooManyUsers: (max: number, used: number) => `This plan allows ${users(max)} and you have ${used}. Remove some first.`,
    currentPassword: 'Current password',
    newPassword: 'New password',
    repeatPassword: 'Repeat new password',
    changePassword: 'Change password',
    passwordChanged: 'Password changed',
    currentMissing: 'Enter your current password.',
    currentWrong: 'The current password is wrong.',
    passwordMismatch: 'The passwords do not match.',
    notifications: 'Notifications',
    notifyUsage: 'High processor load',
    notifyInvoices: 'New invoices',
    notifyHint: 'Changes are saved right away.',
    notifySaved: 'Notifications saved',
    delete: 'Delete account',
    deleteHint: 'Removes your servers, users and invoices from this browser. The demo account comes back with its original data the next time you sign in.',
    confirmTitle: 'Delete your account?',
    confirmText: 'Your servers, users and invoices are removed. You cannot undo this.',
  },
};
