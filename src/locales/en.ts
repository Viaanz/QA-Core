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
    title: 'QA-Core: cloud hosting for sites and apps',
    description: 'Cloud servers for sites and apps, with one price for the whole plan and no extra fee for traffic.',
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
    help: 'Help',
    questions: 'Questions',
    contact: 'Contact',
    contactUs: 'Contact us',
    demo: 'Demo account',
    issues: 'Report a problem',
    compare: 'Compare prices',
    popular: 'Popular questions',
    /** One sentence at the bottom of each menu. */
    notes: {
      services: 'The demo account has servers and charts ready.',
      pricing: 'Pay for a year and get two months free.',
      help: 'We answer every message within one working day.',
    },
    /** Short descriptions in the menus. */
    hints: {
      servers: 'Create, stop and start servers',
      usage: 'Processor load and traffic',
      invoices: 'What you pay for and when',
      team: 'People and what they can do',
      contact: 'Plans, invoices and technical problems',
      demo: 'Look around without signing up',
      issues: 'On the project page on GitHub',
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
    cookies: 'Cookie settings',
  },

  cookies: {
    title: 'Cookies on this site',
    text: 'You can accept or reject the optional ones. This is a test site, so they stay in your browser and are not sent to anyone.',
    accept: 'Accept all',
    reject: 'Reject all',
    choose: 'Choose cookies',
    save: 'Save my choice',
    groups: 'Kinds of cookies',
    necessary: { name: 'Necessary', text: 'Remember this choice. Always on.' },
    statistics: { name: 'Statistics', text: 'Count the pages you open.' },
    marketing: { name: 'Marketing', text: 'Remember which link brought you here.' },
  },

  newsletter: {
    title: 'News from the clouds',
    text: 'One short email a month about new regions and features.',
    submit: 'Subscribe',
    done: (email: string) => `Thank you. ${email} is on the list. This is a test site, so no email will arrive.`,
  },

  hero: {
    title: (price: string) => `Cloud hosting from ${price} a month`,
    text: 'Run your site or app on your own cloud servers. You pay one price for the whole plan, however many visits you get.',
    plans: 'Choose a plan',
    demo: 'Try the demo account',
    /** Short facts under the buttons. Each one is true for every plan. */
    facts: (regions: number) => [
      { value: `${regions} regions`, text: 'from Warsaw to Singapore' },
      { value: 'No traffic fees', text: 'the price depends only on the plan' },
      { value: '2 months free', text: 'when you pay for a year' },
      { value: 'Change plans', text: 'at any time in settings' },
    ],
  },

  services: {
    servers: 'Servers',
    usage: 'Usage',
    invoices: 'Invoices',
    team: 'Team access',
  },

  /** Pages behind the entries of the header menu. */
  topics: {
    path: 'You are here',
    signUp: 'Create an account',
    demo: 'Try the demo account',
    questions: 'Questions',
    otherServices: 'Other services',
    otherPlans: 'Other plans',
    example: 'Example',

    services: {
      servers: {
        title: 'Servers',
        heading: 'A new server from one short form',
        text: 'Give it a name, choose a region and a size, and press Create. The server starts right away and joins your list.',
        pointsTitle: 'What you can do with a server',
        points: [
          { title: 'Start and stop', text: 'One button on each row. A stopped server keeps its name, region and size, so you can start it again later.' },
          { title: 'Find it fast', text: 'Search by name, show only the servers that are running and sort the list by name, region or date.' },
          { title: 'Delete safely', text: 'The panel asks before it deletes anything, because a deleted server cannot be brought back.' },
        ],
        table: {
          title: 'Sizes to choose from',
          text: 'Every size is available in Warsaw, Frankfurt, Dublin, Virginia and Singapore.',
          head: ['Size', 'Processor', 'Memory', 'Good for'],
          rows: [
            ['Small', '1 CPU', '2 GB', 'A test page or a small site'],
            ['Medium', '2 CPU', '4 GB', 'A shop or a company site'],
            ['Large', '4 CPU', '8 GB', 'An API with steady traffic'],
            ['Extra large', '8 CPU', '16 GB', 'A database or heavy reports'],
          ],
        },
        questions: [
          { q: 'What can I name a server?', a: 'Use 3 to 30 lowercase letters, digits or hyphens, for example web-01. Each name can be used once per account.' },
          { q: 'Which region should I choose?', a: 'The one closest to the people who use your site. The shorter the way, the faster a page opens.' },
          { q: 'How many servers can I have?', a: 'It depends on the plan: 2 on Starter, 10 on Team and 50 on Business. Stopped servers count too.' },
        ],
      },
      usage: {
        title: 'Usage',
        heading: 'See which server works too hard',
        text: 'Two charts show the processor load and the traffic of your servers, day by day. Look at all of them together or at one.',
        chart: 'Example: processor load, last 7 days',
        chartLabel: 'Example chart of processor load over 7 days. It stays between 31 and 48 percent and reaches 82 percent on Saturday.',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        pointsTitle: 'Made for a quick look',
        points: [
          { title: 'A week or a month', text: 'Switch between the last 7 and the last 30 days to tell a busy evening from a lasting change.' },
          { title: 'Every day in numbers', text: 'Point at a day to read its value, move along the chart with the arrow keys or open the same numbers as a table.' },
          { title: 'A message in time', text: 'Turn on notifications in settings and find out when the processor load gets high.' },
        ],
        table: {
          title: 'How to read the numbers',
          text: 'No single day decides. Look for values that stay high for several days in a row.',
          head: ['You see', 'It means', 'What to do'],
          rows: [
            ['Load under 20%', 'The server is mostly waiting', 'Consider a smaller size'],
            ['Load from 20% to 70%', 'The size fits the work', 'Nothing'],
            ['Load over 70% for days', 'Pages may open slowly', 'Move to a larger size'],
            ['Traffic grows, load does not', 'More visits, still room', 'Keep watching'],
          ],
        },
        questions: [
          { q: 'Why does a new server have no chart?', a: 'Usage appears the day after you create a server, once there is a full day to show.' },
          { q: 'Can I check a single server?', a: 'Yes. Choose it above the charts. With all servers chosen, you see their average load and total traffic.' },
          { q: 'Do I pay extra for traffic?', a: 'No. The price depends only on the plan.' },
        ],
      },
      invoices: {
        title: 'Invoices',
        heading: 'One invoice, one clear amount',
        text: 'You get one invoice for each billing period. It says which plan it covers, how much it costs and whether it is paid.',
        paper: { number: 'Invoice QC-202610', item: 'Team plan, monthly', servers: 'Up to 10 servers', users: 'Up to 5 users', total: 'Total' },
        pointsTitle: 'No surprises at the end of the month',
        points: [
          { title: 'The same price every time', text: 'You pay for the plan. The number of running servers and the traffic do not change the amount.' },
          { title: 'Unpaid invoices stand out', text: 'The panel shows the sum that is left to pay and lists only the unpaid invoices when you ask for it.' },
          { title: 'Monthly or yearly', text: 'With yearly billing you get one invoice a year and pay for ten months instead of twelve.' },
        ],
        table: {
          title: 'What is on an invoice',
          text: 'All invoices sit on one list, the newest at the top.',
          head: ['Part', 'Example', 'What it is for'],
          rows: [
            ['Number', 'QC-202610', 'Give it when you write to us about an invoice'],
            ['Item', 'Team plan, monthly', 'The plan and the billing period'],
            ['Amount', '$49.00', 'The full price for that period'],
            ['Status', 'Due or Paid', 'Due means the invoice is waiting for you'],
          ],
        },
        questions: [
          { q: 'When does a new plan change the price?', a: 'From the next invoice. The one you already have stays as it is.' },
          { q: 'Can I switch from monthly to yearly?', a: 'Yes, in settings, at any time. The yearly price applies from your next invoice.' },
          { q: 'Will this site charge my card?', a: 'No. This is a test site. The payment page accepts only its own test cards and marks the invoice as paid.' },
        ],
      },
      team: {
        title: 'Team access',
        heading: 'The right access for each person',
        text: 'Invite people by email and give each of them a role. Change it when their work changes and remove access when they leave.',
        list: 'Users',
        pointsTitle: 'Who gets in is up to you',
        points: [
          { title: 'Invite in one step', text: 'Enter a name and an email address and choose a role. The person shows up on the list as invited.' },
          { title: 'Change a role on the list', text: 'Pick another role next to the name. The change is saved at once.' },
          { title: 'Close access right away', text: 'Remove a person and they can no longer open the panel. Their servers keep running.' },
        ],
        table: {
          title: 'What each role can do',
          text: 'The owner of the account is always an admin and cannot be removed.',
          head: ['Task', 'Viewer', 'Developer', 'Admin'],
          rows: [
            ['See servers and usage', 'Yes', 'Yes', 'Yes'],
            ['Create, start and stop servers', 'No', 'Yes', 'Yes'],
            ['Delete servers', 'No', 'No', 'Yes'],
            ['Pay invoices and change the plan', 'No', 'No', 'Yes'],
            ['Invite and remove people', 'No', 'No', 'Yes'],
          ],
        },
        questions: [
          { q: 'How many people can I invite?', a: 'Starter is for one person. Team has room for 5 users and Business for 25, the owner included.' },
          { q: 'Can two people share one account?', a: 'It is better to invite each person. Then you can remove one of them without changing a password for everyone.' },
          { q: 'Will the invited person get an email?', a: 'Not from this test site. The person only appears on the list in your panel.' },
        ],
      },
    },

    plans: {
      starter: {
        heading: 'Starter: room for a first project',
        text: 'Two servers and one user. Enough to put a site online and keep a copy for trying things out.',
        pointsTitle: 'Starter fits when',
        points: [
          { title: 'You work alone', text: 'The plan has one user, so there are no roles to set and nobody to invite.' },
          { title: 'You are trying an idea', text: 'Put the site on one server and test changes on the other before anyone sees them.' },
          { title: 'You want a small bill', text: 'It is the lowest price we have, and it does not grow with traffic.' },
        ],
        questions: [
          { q: 'What if I need a third server?', a: 'Move to the Team plan in settings. Your two servers stay as they are.' },
          { q: 'How fast do you answer emails?', a: 'Within one working day.' },
        ],
      },
      team: {
        heading: 'Team: for a product with people behind it',
        text: 'Ten servers and five users, each with a role of their own. Help is available by email and chat.',
        pointsTitle: 'Team fits when',
        points: [
          { title: 'A few people share the work', text: 'Give developers access to servers and let others only look.' },
          { title: 'You need separate places', text: 'Keep the live site, the test version and the database on servers of their own.' },
          { title: 'You prefer to ask on chat', text: 'Chat is open on working days, and email works as well.' },
        ],
        questions: [
          { q: 'Can I go back to Starter?', a: 'Yes, once you have no more than 2 servers and 1 user. The panel tells you what to remove first.' },
          { q: 'Does the owner count as a user?', a: 'Yes. The five users are you and four more people.' },
        ],
      },
      business: {
        heading: 'Business: many products, one panel',
        text: 'Fifty servers and twenty-five users, with phone support day and night.',
        pointsTitle: 'Business fits when',
        points: [
          { title: 'You run several products', text: 'Fifty servers leave room for each product in more than one region.' },
          { title: 'Teams need clear limits', text: 'With 25 users, roles decide who can delete a server and who can only look.' },
          { title: 'A problem cannot wait', text: 'Call at any hour. Somebody picks up at night and on holidays too.' },
        ],
        questions: [
          { q: 'What if fifty servers are not enough?', a: 'Write to us through the contact form and tell us how many you need.' },
          { q: 'Is the phone number for every user?', a: 'Yes. Anyone with access to the panel can call.' },
        ],
      },
    },

    price: (monthly: string, yearly: string) => `${monthly} per month or ${yearly} per year`,
    rack: (n: number) => `Room for ${n} servers in the racks`,
    compare: {
      title: 'Compare the plans',
      text: 'You can change the plan at any time in settings.',
      feature: 'What you get',
      monthly: 'Price per month',
      yearly: 'Price per year',
      servers: 'Servers',
      users: 'Users',
      support: 'Support',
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
    recommended: 'Recommended for teams',
    /** Line under the price, for each billing period. */
    saving: {
      monthly: (yearly: string) => `or ${yearly} for a whole year`,
      yearly: (saved: string) => `${saved} less than paying monthly`,
    },
    note: 'Prices in US dollars. Traffic is included in every plan, and you can change the plan at any time in settings.',
  },

  plans: {
    starter: { name: 'Starter', text: 'For a first project or a side project.', support: 'Email support' },
    team: { name: 'Team', text: 'For a product with a few people behind it.', support: 'Email and chat support' },
    business: { name: 'Business', text: 'For several products and larger teams.', support: 'Phone support, day and night' },
  },

  questions: {
    title: 'Questions',
    items: [
      { q: 'Do I pay extra for traffic?', a: 'No. The price depends only on the plan, so a busy month costs the same as a quiet one.' },
      { q: 'Is it cheaper to pay for a year?', a: 'Yes. A year costs as much as ten months, so you get two months free. This applies to every plan.' },
      { q: 'Can I change my plan later?', a: 'Yes. Open settings in the panel and choose another plan. The new price applies from your next invoice.' },
      { q: 'What happens when I reach the server limit?', a: 'Your servers keep running. To add another one, delete a server or move to a larger plan.' },
      { q: 'Can I get a deleted server back?', a: 'No. Deleting is permanent, so the panel asks you to confirm it first. Stop the server if you may need it again.' },
      { q: 'Is this a real service?', a: 'No. It is a test site. Accounts and servers exist only in your browser, so do not enter a password you use elsewhere.' },
    ],
  },

  contact: {
    title: 'Contact us',
    text: 'Ask about plans, invoices or anything that does not work as you expect.',
    when: 'We answer within one working day.',
    topic: 'Topic',
    topics: ['Plans and pricing', 'Technical problem', 'Invoices', 'Something else'],
    message: 'Message',
    nameExample: 'Your name',
    messageExample: 'What can we help you with?',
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
    emailExample: 'name@email.com',
    nameMissing: 'Enter your name.',
    emailInvalid: 'Enter an email address like name@email.com.',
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
    summary: 'Your order',
    change: 'You can change the plan at any time in settings.',
    price: { monthly: (price: string) => `${price} per month`, yearly: (price: string) => `${price} per year` },
    terms: 'I understand this is a test service',
    submit: 'Continue to payment',
    hasAccount: 'Already have an account?',
    signIn: 'Sign in',
    termsMissing: 'Tick the box to continue.',
    emailTaken: 'An account with this email already exists.',
    blocked: 'This browser blocks storage for the site, so accounts do not work here.',
  },

  checkout: {
    title: 'Payment',
    heading: 'Pay for your plan',
    text: 'This is a test site. It takes no money and accepts only the test cards below, so do not enter a real card.',
    order: 'Your order',
    invoice: (id: string) => `Invoice ${id}`,
    cards: 'Test cards',
    cardsHint: 'Choose one to fill in the form.',
    results: {
      paid: 'The payment goes through',
      declined: 'The bank declines the card',
      funds: 'Not enough money on the card',
    },
    number: 'Card number',
    numberShort: 'Enter all 16 digits of the card number.',
    numberUnknown: 'This is not a test card. Choose one from the list above.',
    expiry: 'Expiry date',
    expiryExample: 'MM / YY',
    expiryInvalid: 'Enter a date like 08 / 30.',
    expired: 'This card has expired.',
    code: 'Security code',
    codeShort: 'Enter 3 digits.',
    holder: 'Name on card',
    holderMissing: 'Enter the name on the card.',
    submit: (amount: string) => `Pay ${amount}`,
    waiting: 'Paying…',
    later: 'Pay later in the panel',
    failed: {
      declined: 'The bank declined this card. Nothing was paid. Try another card.',
      funds: 'There is not enough money on this card. Nothing was paid. Try another card.',
    },
    done: 'Payment complete',
    doneText: 'The invoice is paid. This is a test site, so no money was taken.',
    receipt: { invoice: 'Invoice', plan: 'Item', amount: 'Amount', card: 'Card' },
    ending: (digits: string) => `Ending in ${digits}`,
    invoices: 'See all invoices',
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
