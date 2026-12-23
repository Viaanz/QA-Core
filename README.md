# QA-Core

Every change and its description is listed in the [changelog](CHANGELOG.md). It updates automatically after each push to `main`.

## How to describe commits

```
Short title of the change

Changes: ...
Introduces: ...
```

## Website

A fictional cloud platform to practise testing on: a public site with pricing, and a panel with servers, usage, invoices, users and settings. There is no server behind it. Accounts are kept in the browser's local storage.

The site is built with [Astro](https://astro.build) and needs Node.js 22.23.4 or newer.

```
npm install
npm run dev      # local server at http://localhost:4321
npm run check    # type check
npm run build    # static files in dist/
```

| What | Where |
| --- | --- |
| Page text and links | `src/data/site.ts` |
| Plans, regions, sizes and roles | `src/data/catalog.ts` |
| Header, footer and page sections | `src/components/` |
| Pages, including the panel | `src/pages/` |
| Accounts and sample data | `src/lib/store.ts` |
| Colours, type and shared styles | `src/styles/` |

### Testing it

- Demo account: `demo@example.com`, password `demo1234`.
- Controls, rows and messages have `data-testid` attributes, for example `login-submit` or `server-web-01`.
- To start again with the original data, delete the account in settings or clear the site's local storage.
- Usage and invoice dates follow today's date. Set the browser clock in a test to get the same numbers every time.
- Sign-in needs `localhost` or HTTPS.
