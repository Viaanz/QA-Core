# QA-Core

Every change and its description is listed in the [changelog](CHANGELOG.md). It updates automatically after each push to `main`.

## How to describe commits

```
Short title of the change

Changes: ...
Introduces: ...
```

## Website

A fictional cloud platform to practise testing on: a public site with pricing, a test payment and a panel with servers, usage, invoices, users and settings. There is no server behind it. Accounts are kept in the browser's local storage, and the cookie choice in a cookie.

The website is at <https://viaanz.github.io/QA-Core/>.

The site is built with [Astro](https://astro.build) and needs Node.js 22.23.4 or newer.

```
npm install
npm run dev      # local server at http://localhost:4321
npm run check    # type check
npm run build    # static files in dist/
```

| What | Where |
| --- | --- |
| All texts, one file per language | `src/locales/` |
| Menu and footer links | `src/data/site.ts` |
| Plans, prices and limits | `src/data/catalog.ts` |
| Header, footer and logo | `src/components/layout/` |
| Home page sections | `src/components/sections/` |
| Pages of services and plans | `src/pages/services/`, `src/pages/pricing/`, `src/components/topics/` |
| Form parts | `src/components/forms/`, `src/lib/choice.ts` |
| Pages, including the panel | `src/pages/` |
| Accounts and sample data | `src/lib/store.ts` |
| Cookie choice and optional cookies | `src/lib/cookies.ts` |
| Colours, type and shared styles | `src/styles/` |

### Release

Each merge to `main` releases the site to GitHub Pages. The `Website` workflow checks the types and builds the site first, and a failed step stops the release. To release again without a change, open the workflow in the Actions tab and choose **Run workflow**.

### Adding a language

1. Copy `src/locales/en.ts`, for example to `pl.ts`, and translate the texts.
2. In `src/locales/index.ts`, add it to `locales` and set `active` to its code.
3. Run `npm run check`. It reports any text that is missing.

The components stay the same, because they only refer to texts by name. The site is built in one language at a time.

### Testing it

- Demo account: `demo@example.com`, password `demo1234`.
- Test cards for the payment page: `4242 4242 4242 4242` pays, `4000 0000 0000 0002` is declined and `4000 0000 0000 9995` has too little money. Any other number is refused.
- Controls, rows and messages have `data-testid` attributes, for example `login-submit` or `server-web-01`.
- Lists such as `signup-plan` open on the page. Press the list, then one of its options, for example the second `signup-plan-option`. The chosen value is in `signup-plan-value`.
- To start again with the original data, delete the account in settings or clear the site's local storage.
- Usage and invoice dates follow today's date. Set the browser clock in a test to get the same numbers every time.
- Sign-in needs `localhost` or HTTPS.
