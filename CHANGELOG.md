# Changelog

## Merge pull request #51 from Viaanz/feature/website-release

2027-01-01 18:31 · Vianz · [`851d7cd`](https://github.com/Viaanz/QA-Core/commit/851d7cd135131dd740e293d349d20d49cd363bfa)

Release the website to GitHub Pages

**Files:**

- added: `.github/workflows/pages.yml`
- modified: `README.md`

## Merge pull request #50 from Viaanz/feature/question-list

2026-12-30 22:03 · Vianz · [`2cf2ff0`](https://github.com/Viaanz/QA-Core/commit/2cf2ff074a6db71c231c07820952641bf88328bb)

Show questions as a list

**Files:**

- modified: `src/components/sections/Faq.astro`
- deleted: `src/components/sections/QuestionCards.astro`
- added: `src/components/sections/QuestionList.astro`
- modified: `src/components/topics/Topic.astro`
- modified: `src/locales/en.ts`

## Merge pull request #49 from Viaanz/feature/simple-steps

2026-12-30 22:03 · Vianz · [`dd4a32c`](https://github.com/Viaanz/QA-Core/commit/dd4a32c9560fe6e5271f1081e4c67a22ae0c28ab)

Simplify the four steps on the home page

**Files:**

- modified: `src/components/sections/Workflow.astro`
- modified: `src/locales/en.ts`

## Merge pull request #48 from Viaanz/feature/simple-pricing

2026-12-30 22:03 · Vianz · [`db278f3`](https://github.com/Viaanz/QA-Core/commit/db278f35cc632c5ce74559a5b538c2675d3e06b8)

Simplify the pricing cards

**Files:**

- modified: `src/components/sections/Pricing.astro`
- modified: `src/locales/en.ts`

## Merge pull request #47 from Viaanz/feature/simple-hero

2026-12-30 22:02 · Vianz · [`ffd7e92`](https://github.com/Viaanz/QA-Core/commit/ffd7e9234489e057489bf174de4e0e474a8ba9e0)

Simplify the top of the home page

**Files:**

- modified: `src/components/sections/Hero.astro`
- modified: `src/locales/en.ts`

## Merge pull request #46 from Viaanz/feature/contact-page

2026-12-30 22:02 · Vianz · [`235516a`](https://github.com/Viaanz/QA-Core/commit/235516a1a8ca03cb2830fe9049d3616e7cf3cc59)

Move the contact form to its own page

**Files:**

- added: `src/components/forms/ContactForm.astro`
- modified: `src/components/sections/Contact.astro`
- modified: `src/data/site.ts`
- modified: `src/locales/en.ts`
- added: `src/pages/contact.astro`

## Merge pull request #45 from Viaanz/feature/short-menu

2026-12-30 22:02 · Vianz · [`3954e89`](https://github.com/Viaanz/QA-Core/commit/3954e890c4cbcc4626377531639344e03b6a94b6)

Shorten the header menus

**Files:**

- modified: `src/components/layout/Header.astro`
- modified: `src/components/layout/MenuBlock.astro`
- modified: `src/data/site.ts`
- modified: `src/locales/en.ts`

## Merge pull request #44 from Viaanz/feature/dark-look

2026-12-30 22:02 · Vianz · [`7ecc90c`](https://github.com/Viaanz/QA-Core/commit/7ecc90c416b38c58d5e16d247498e44ee474f64d)

Give the whole site a dark look

**Files:**

- modified: `src/components/layout/Cookies.astro`
- modified: `src/components/layout/Header.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/components/sections/QuestionCards.astro`
- modified: `src/components/topics/ServicePicture.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/styles/forms.css`
- modified: `src/styles/global.css`
- modified: `src/styles/panel.css`

## Merge pull request #42 from Viaanz/feature/panel-lists

2026-12-27 19:02 · Vianz · [`335a197`](https://github.com/Viaanz/QA-Core/commit/335a19788a01bf12f93d9acbf6dd7aafa34b7627)

Give the lists in the panel their own look

**Files:**

- modified: `src/lib/choice.ts`
- modified: `src/lib/ui.ts`
- modified: `src/pages/panel/index.astro`
- modified: `src/pages/panel/invoices.astro`
- modified: `src/pages/panel/settings.astro`
- modified: `src/pages/panel/usage.astro`
- modified: `src/pages/panel/users.astro`
- modified: `src/styles/forms.css`
- modified: `src/styles/panel.css`

## Merge pull request #43 from Viaanz/feature/signup-lists

2026-12-27 19:02 · Vianz · [`09a0e65`](https://github.com/Viaanz/QA-Core/commit/09a0e65cbc99256533fcb1d4e9c6c2b24d17a4e4)

Give the lists in the sign-up form their own look

**Files:**

- modified: `README.md`
- modified: `src/pages/signup.astro`

## Merge pull request #41 from Viaanz/feature/checkout

2026-12-27 18:32 · Vianz · [`b1cf27f`](https://github.com/Viaanz/QA-Core/commit/b1cf27f7b35d7e1948a212bea6c0ce7a1c0cc0d1)

Add a test payment for a plan

**Files:**

- modified: `README.md`
- modified: `src/components/forms/Field.astro`
- modified: `src/data/catalog.ts`
- modified: `src/lib/store.ts`
- modified: `src/locales/en.ts`
- added: `src/pages/checkout.astro`
- modified: `src/pages/panel/invoices.astro`
- modified: `src/pages/signup.astro`
- modified: `src/styles/panel.css`

## Merge pull request #40 from Viaanz/feature/language-list

2026-12-25 19:02 · Vianz · [`f41642e`](https://github.com/Viaanz/QA-Core/commit/f41642eb117a35d92600ed0f82d76759088cd0f0)

Tidy up the language list in the menu

**Files:**

- modified: `src/components/layout/Header.astro`

## Merge pull request #39 from Viaanz/feature/topic-list

2026-12-25 19:01 · Vianz · [`59def54`](https://github.com/Viaanz/QA-Core/commit/59def54dc609d0b03ebb319fe4ad05af997c2edd)

Give the topic list in the contact form its own look

**Files:**

- modified: `README.md`
- modified: `src/components/sections/Contact.astro`
- added: `src/lib/choice.ts`
- modified: `src/styles/forms.css`

## Merge pull request #38 from Viaanz/feature/green-peach

2026-12-25 18:52 · Vianz · [`6bf02c3`](https://github.com/Viaanz/QA-Core/commit/6bf02c399dec0fd8c7040c25e584b10a5436920e)

Change the colors to green and peach

**Files:**

- modified: `public/favicon.svg`
- modified: `src/components/layout/Footer.astro`
- modified: `src/components/layout/Header.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/components/sections/Pricing.astro`
- modified: `src/components/topics/ServicePicture.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/styles/forms.css`
- modified: `src/styles/global.css`

## Merge pull request #36 from Viaanz/feature/hidden-arrows

2026-12-25 18:49 · Vianz · [`e5768e4`](https://github.com/Viaanz/QA-Core/commit/e5768e42e91976633159ce7d79ac80d1e144edee)

Stop the home page from sliding sideways on small laptops

**Files:**

- modified: `src/components/sections/Pricing.astro`

## Merge pull request #37 from Viaanz/feature/cookie-consent

2026-12-25 18:48 · Vianz · [`0faf711`](https://github.com/Viaanz/QA-Core/commit/0faf7115422f0249aaa030805b8d7a1b32927746)

Ask for consent to optional cookies

**Files:**

- modified: `README.md`
- added: `src/components/layout/Cookies.astro`
- modified: `src/components/layout/Footer.astro`
- modified: `src/layouts/Layout.astro`
- added: `src/lib/cookies.ts`
- modified: `src/locales/en.ts`

## Merge pull request #35 from Viaanz/feature/navy-plan-buttons

2026-12-25 18:39 · Vianz · [`712b512`](https://github.com/Viaanz/QA-Core/commit/712b512426fedbf90abdec5a6299419e6f2ed00a)

Make the buttons of the other plans navy

**Files:**

- modified: `src/components/sections/Pricing.astro`

## Merge pull request #34 from Viaanz/feature/plan-label

2026-12-25 18:37 · Vianz · [`d938c26`](https://github.com/Viaanz/QA-Core/commit/d938c26cc1920140c65963592c2a0a290f8468d1)

Remove the frame around the Team plan

**Files:**

- modified: `src/components/sections/Pricing.astro`

## Merge pull request #33 from Viaanz/feature/scroll-button

2026-12-25 18:33 · Vianz · [`63bd560`](https://github.com/Viaanz/QA-Core/commit/63bd560a032a59b23db740ccaa94254adf3e553d)

Hide the back-to-top button at the top of the page

**Files:**

- modified: `src/components/layout/Footer.astro`

## Merge pull request #32 from Viaanz/feature/remove-sample-quotes

2026-12-25 18:33 · Vianz · [`491b968`](https://github.com/Viaanz/QA-Core/commit/491b968da7ee5979e9f15a9fb88e6864bb6a96b5)

Remove made-up customer quotes

**Files:**

- modified: `src/components/layout/Footer.astro`
- deleted: `src/components/sections/Testimonials.astro`
- modified: `src/locales/en.ts`

## Merge pull request #31 from Viaanz/feature/buying-questions

2026-12-25 18:33 · Vianz · [`042b1c2`](https://github.com/Viaanz/QA-Core/commit/042b1c2f3cb12f5025b479ee3601e477ea1e13fe)

Answer the questions that come before a purchase

**Files:**

- modified: `src/components/sections/Faq.astro`
- modified: `src/components/sections/QuestionCards.astro`
- modified: `src/locales/en.ts`

## Merge pull request #30 from Viaanz/feature/order-summary

2026-12-25 18:32 · Vianz · [`d4ece43`](https://github.com/Viaanz/QA-Core/commit/d4ece437ddccefa0341da602b7cdb64d6729aa11)

Show what is being ordered next to the sign-up form

**Files:**

- modified: `src/locales/en.ts`
- modified: `src/pages/signup.astro`

## Merge pull request #29 from Viaanz/feature/typography

2026-12-25 18:32 · Vianz · [`4c6222e`](https://github.com/Viaanz/QA-Core/commit/4c6222e7f33006755d0decddc98f6fb1da9f2667)

Use one clearer typeface and closer sections

**Files:**

- modified: `package-lock.json`
- modified: `package.json`
- modified: `src/components/layout/Header.astro`
- modified: `src/components/layout/MenuBlock.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/components/sections/Pricing.astro`
- modified: `src/components/sections/QuestionCards.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/pages/panel/usage.astro`
- modified: `src/styles/global.css`

## Merge pull request #28 from Viaanz/feature/color-roles

2026-12-25 18:32 · Vianz · [`151b2ab`](https://github.com/Viaanz/QA-Core/commit/151b2abe02fced686ca92b28b245fcff5dc9c4dc)

Keep coral for the way to a plan

**Files:**

- modified: `src/components/layout/Header.astro`
- modified: `src/components/sections/Workflow.astro`
- modified: `src/components/topics/ServicePicture.astro`
- modified: `src/styles/global.css`

## Merge pull request #27 from Viaanz/feature/pricing-choice

2026-12-25 18:32 · Vianz · [`948347b`](https://github.com/Viaanz/QA-Core/commit/948347b83ab6e1188ccbb82df5c890afc557c2ac)

Show the prices sooner and make the choice easier

**Files:**

- modified: `src/components/sections/Pricing.astro`
- modified: `src/locales/en.ts`
- modified: `src/pages/index.astro`

## Merge pull request #26 from Viaanz/feature/hero-offer

2026-12-25 18:31 · Vianz · [`22f61b5`](https://github.com/Viaanz/QA-Core/commit/22f61b521a0f34ddfae6c8bcadae5206ee4a6c77)

Say what is sold and how to buy it at the top of the page

**Files:**

- modified: `src/components/sections/Hero.astro`
- modified: `src/locales/en.ts`

## Merge pull request #25 from Viaanz/feature/new-header

2026-12-25 18:17 · Vianz · [`858bed7`](https://github.com/Viaanz/QA-Core/commit/858bed7cbc0e476e869cb8ba06b3e043c9565a44)

Rebuild the header with large white menus

**Files:**

- modified: `src/components/layout/Header.astro`
- added: `src/components/layout/MenuBlock.astro`
- modified: `src/components/sections/QuestionCards.astro`
- modified: `src/data/site.ts`
- modified: `src/locales/en.ts`

## Merge pull request #24 from Viaanz/feature/navy

2026-12-25 18:17 · Vianz · [`a6e8edf`](https://github.com/Viaanz/QA-Core/commit/a6e8edfef8b634c64c4b054a8c44f902012ae267)

Change the main color to navy

**Files:**

- modified: `public/favicon.svg`
- modified: `src/components/layout/Footer.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/styles/forms.css`
- modified: `src/styles/global.css`

## Merge pull request #23 from Viaanz/feature/bold-hero

2026-12-25 17:28 · Vianz · [`58d0c0a`](https://github.com/Viaanz/QA-Core/commit/58d0c0aea4690c37284c95ca7c53f80276c0f0bf)

Put the top of the home page on the brand color

**Files:**

- modified: `src/components/layout/Header.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/locales/en.ts`

## Merge pull request #22 from Viaanz/feature/ink-coral

2026-12-25 17:28 · Vianz · [`c865bab`](https://github.com/Viaanz/QA-Core/commit/c865bab3427d57bb6705a6fdf3feeb250999774a)

Color the site in ink and coral

**Files:**

- modified: `public/favicon.svg`
- modified: `src/components/layout/Footer.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/styles/forms.css`
- modified: `src/styles/global.css`

## Merge pull request #21 from Viaanz/feature/typed-title

2026-12-25 17:15 · Vianz · [`cb630fc`](https://github.com/Viaanz/QA-Core/commit/cb630fc8567bb2f948a8cc4b11408e97becaa926)

Type the title when the home page opens

**Files:**

- deleted: `src/components/sections/Blocks.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/locales/en.ts`

## Merge pull request #20 from Viaanz/feature/remove-services

2026-12-25 17:14 · Vianz · [`6d5483c`](https://github.com/Viaanz/QA-Core/commit/6d5483c1c83095c58d79d7bc78be4d18f8609463)

Remove the services block from the home page

**Files:**

- deleted: `src/components/sections/Services.astro`
- modified: `src/components/topics/Topic.astro`
- modified: `src/data/site.ts`
- modified: `src/locales/en.ts`
- modified: `src/pages/index.astro`

## Merge pull request #19 from Viaanz/feature/full-width-header

2026-12-25 17:14 · Vianz · [`9e4595f`](https://github.com/Viaanz/QA-Core/commit/9e4595fb0334458803e18e4903d77d11efe9b0e9)

Stretch the header to the full width

**Files:**

- modified: `src/components/layout/Header.astro`
- modified: `src/styles/global.css`

## Merge pull request #18 from Viaanz/feature/calm-background

2026-12-25 17:13 · Vianz · [`e7c126f`](https://github.com/Viaanz/QA-Core/commit/e7c126f4bcaf905ffaa00fefbc3c73b83759dffb)

Calm the background of the site

**Files:**

- modified: `src/components/forms/AuthCard.astro`
- modified: `src/components/layout/Footer.astro`
- modified: `src/components/layout/Header.astro`
- deleted: `src/components/sections/Cloud.astro`
- modified: `src/components/sections/QuestionCards.astro`
- modified: `src/components/sections/Testimonials.astro`
- modified: `src/components/topics/Topic.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/styles/global.css`
- modified: `src/styles/panel.css`

## Merge pull request #17 from Viaanz/feature/hero-blocks

2026-12-25 14:31 · Vianz · [`237125f`](https://github.com/Viaanz/QA-Core/commit/237125f2fdeadc535f83d2e96aef0219745a7f3f)

Open the home page with a field of 3D blocks

**Files:**

- added: `src/components/sections/Blocks.astro`
- deleted: `src/components/sections/City.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/locales/en.ts`

## Merge pull request #16 from Viaanz/feature/remove-server-list

2026-12-25 13:42 · Vianz · [`d1baab4`](https://github.com/Viaanz/QA-Core/commit/d1baab437f92b750aedc24c1e290c0fabc1e3eb6)

Remove the server list from the home page

**Files:**

- modified: `src/components/sections/Services.astro`
- modified: `src/data/site.ts`
- modified: `src/locales/en.ts`

## Merge pull request #15 from Viaanz/feature/clear-blue

2026-12-25 13:42 · Vianz · [`c9edea3`](https://github.com/Viaanz/QA-Core/commit/c9edea30e97754ca8d886c62f528a9f9d6d65df0)

Color the whole site clear blue

**Files:**

- modified: `public/favicon.svg`
- modified: `src/components/layout/Footer.astro`
- modified: `src/components/topics/ServicePicture.astro`
- modified: `src/styles/forms.css`
- modified: `src/styles/global.css`

## Merge pull request #14 from Viaanz/feature/remove-dark-mode

2026-12-25 13:35 · Vianz · [`19176e7`](https://github.com/Viaanz/QA-Core/commit/19176e71c15bb0d3db989155dd8bc5e5c6fb6059)

Remove dark mode

**Files:**

- modified: `src/components/forms/AuthCard.astro`
- modified: `src/components/layout/Header.astro`
- deleted: `src/components/layout/ThemeSwitch.astro`
- modified: `src/components/sections/City.astro`
- modified: `src/components/sections/Hero.astro`
- deleted: `src/components/sections/Stars.astro`
- deleted: `src/components/sections/Sun.astro`
- modified: `src/components/topics/Topic.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/layouts/PanelLayout.astro`
- modified: `src/locales/en.ts`
- modified: `src/styles/forms.css`
- modified: `src/styles/global.css`
- modified: `src/styles/panel.css`

## Merge pull request #13 from Viaanz/feature/dark-mode

2026-12-24 12:41 · Vianz · [`24e99f1`](https://github.com/Viaanz/QA-Core/commit/24e99f173ce7826c00a3d88ec1cec4c2f41fe498)

Add a dark mode

**Files:**

- modified: `src/components/forms/AuthCard.astro`
- modified: `src/components/layout/Header.astro`
- added: `src/components/layout/ThemeSwitch.astro`
- modified: `src/components/sections/City.astro`
- modified: `src/components/sections/Hero.astro`
- added: `src/components/sections/Stars.astro`
- added: `src/components/sections/Sun.astro`
- modified: `src/components/topics/Topic.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/layouts/PanelLayout.astro`
- modified: `src/locales/en.ts`
- modified: `src/styles/forms.css`
- modified: `src/styles/global.css`
- modified: `src/styles/panel.css`

## Merge pull request #12 from Viaanz/feature/morning-colors

2026-12-24 12:33 · Vianz · [`7486f25`](https://github.com/Viaanz/QA-Core/commit/7486f25c5eb70989cc12f39dd83abb14d3d02f68)

Give the site a warm morning palette

**Files:**

- modified: `public/favicon.svg`
- modified: `src/components/forms/AuthCard.astro`
- modified: `src/components/layout/Footer.astro`
- modified: `src/components/layout/Header.astro`
- modified: `src/components/layout/Logo.astro`
- modified: `src/components/sections/City.astro`
- modified: `src/components/sections/Cloud.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/components/sections/Pricing.astro`
- modified: `src/components/sections/QuestionCards.astro`
- modified: `src/components/sections/Services.astro`
- modified: `src/components/sections/Testimonials.astro`
- modified: `src/components/sections/Workflow.astro`
- modified: `src/components/topics/Racks.astro`
- modified: `src/components/topics/ServicePicture.astro`
- modified: `src/components/topics/Topic.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/layouts/PanelLayout.astro`
- modified: `src/locales/en.ts`
- modified: `src/pages/panel/index.astro`
- …and 7 more

## Merge pull request #11 from Viaanz/feature/contact-form

2026-12-24 01:29 · Vianz · [`3bedc1c`](https://github.com/Viaanz/QA-Core/commit/3bedc1cd58ddc4deb8aba388d5de8e904d168315)

Replace the contact card with a simple form

**Files:**

- modified: `src/components/sections/Contact.astro`
- modified: `src/locales/en.ts`

## Merge pull request #10 from Viaanz/feature/question-cards

2026-12-24 01:25 · Vianz · [`6f967c0`](https://github.com/Viaanz/QA-Core/commit/6f967c09d4cd77386c53da3bc5075827fb417559)

Turn the questions into cards that flip

**Files:**

- deleted: `src/components/sections/Accordion.astro`
- modified: `src/components/sections/Faq.astro`
- added: `src/components/sections/QuestionCards.astro`
- modified: `src/components/topics/Topic.astro`
- modified: `src/locales/en.ts`

## Merge pull request #9 from Viaanz/feature/footer-logo

2026-12-24 01:06 · Vianz · [`845c113`](https://github.com/Viaanz/QA-Core/commit/845c1137f562e5fea15d50e608534cc4fe27e44a)

Move the site name into the last line of the footer
Changes: The large name is gone. The regular logo stands in the lower right corner, level with the back to top button, and leads to the home page.

**Files:**

- modified: `src/components/layout/Footer.astro`
- modified: `src/components/layout/Logo.astro`

## Merge pull request #8 from Viaanz/feature/field-examples

2026-12-24 00:59 · Vianz · [`5020291`](https://github.com/Viaanz/QA-Core/commit/5020291268ab278e2f07d5b1bc208880b6a7f627)

Show examples in the newsletter and contact fields

**Files:**

- modified: `src/components/forms/Field.astro`
- modified: `src/components/layout/Newsletter.astro`
- modified: `src/components/sections/Contact.astro`
- modified: `src/locales/en.ts`
- modified: `src/styles/forms.css`

## Merge pull request #7 from Viaanz/feature/topic-pages

2026-12-24 00:51 · Vianz · [`e7e87b7`](https://github.com/Viaanz/QA-Core/commit/e7e87b7dd3c3d463c7d49b2903a928c8ce88dd45)

Give every service and plan its own page

**Files:**

- modified: `README.md`
- modified: `src/components/layout/Header.astro`
- added: `src/components/sections/Accordion.astro`
- modified: `src/components/sections/Faq.astro`
- modified: `src/components/sections/Pricing.astro`
- modified: `src/components/sections/Services.astro`
- added: `src/components/topics/Racks.astro`
- added: `src/components/topics/ServicePicture.astro`
- added: `src/components/topics/Topic.astro`
- modified: `src/data/site.ts`
- modified: `src/layouts/Base.astro`
- modified: `src/layouts/Layout.astro`
- modified: `src/locales/en.ts`
- added: `src/pages/pricing/[plan].astro`
- added: `src/pages/services/[service].astro`

## Merge pull request #6 from Viaanz/feature/back-to-top

2026-12-24 00:50 · Vianz · [`08a29da`](https://github.com/Viaanz/QA-Core/commit/08a29dab9d1c075f58159fe1092c41477f99276f)

Give the back to top button more room

**Files:**

- modified: `src/components/layout/Footer.astro`

## Stretch the header across the page (#5)

2026-12-24 00:38 · Vianz · [`0b5717c`](https://github.com/Viaanz/QA-Core/commit/0b5717c32a8735dce1c5388c70638b564b617762)

Changes: The header lies at the top edge, stays clear over the picture and turns to glass after scrolling or with an open menu.

Introduces: A line in the menu marks the section in view.

**Files:**

- modified: `src/components/layout/Header.astro`
- modified: `src/styles/global.css`

## Give the site a dark glass look (#4)

2026-12-24 00:20 · Vianz · [`22476a0`](https://github.com/Viaanz/QA-Core/commit/22476a0789aa7d8088a2180446dd2e131c3e2760)

Changes: The home page, sign-in and panel have a dark glass look with mint and orange accents. The footer shows a large site name on a flat background, and the language list is in the header.

Introduces: A home page picture that follows the pointer, and a round button that leads back to the top from anywhere on the page.

**Files:**

- modified: `public/favicon.svg`
- modified: `src/components/forms/AuthCard.astro`
- modified: `src/components/layout/Footer.astro`
- modified: `src/components/layout/Header.astro`
- modified: `src/components/layout/Newsletter.astro`
- modified: `src/components/sections/City.astro`
- modified: `src/components/sections/Contact.astro`
- modified: `src/components/sections/Faq.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/components/sections/Pricing.astro`
- modified: `src/components/sections/Services.astro`
- modified: `src/components/sections/Testimonials.astro`
- modified: `src/components/sections/Workflow.astro`
- modified: `src/layouts/Base.astro`
- modified: `src/layouts/PanelLayout.astro`
- modified: `src/locales/en.ts`
- modified: `src/pages/404.astro`
- modified: `src/pages/panel/index.astro`
- modified: `src/pages/panel/invoices.astro`
- modified: `src/pages/panel/settings.astro`
- …and 5 more

## Polish the design of the whole site (#3)

2026-12-23 23:39 · Vianz · [`e7cae90`](https://github.com/Viaanz/QA-Core/commit/e7cae903763ab1d88547376c42dec7f518ea943b)

Changes: the header menu opens as one block across the whole header, with the account buttons at the right edge. Services, pricing, questions, sign-in and the panel have a new look. The three plans stand side by side and only the one under the pointer is highlighted. One question is open at a time. Quotes open from the footer.

Introduces: a city of server towers at the top of the page, a newsletter card, a language list and a back to top button in the footer, and a sign out button in the header.

**Files:**

- modified: `src/components/forms/AuthCard.astro`
- modified: `src/components/layout/Footer.astro`
- modified: `src/components/layout/Header.astro`
- added: `src/components/layout/Newsletter.astro`
- added: `src/components/sections/City.astro`
- modified: `src/components/sections/Contact.astro`
- modified: `src/components/sections/Faq.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/components/sections/Pricing.astro`
- deleted: `src/components/sections/Racks.astro`
- modified: `src/components/sections/Services.astro`
- modified: `src/components/sections/Testimonials.astro`
- modified: `src/components/sections/Workflow.astro`
- modified: `src/data/site.ts`
- modified: `src/layouts/Base.astro`
- modified: `src/layouts/PanelLayout.astro`
- modified: `src/locales/en.ts`
- modified: `src/locales/index.ts`
- modified: `src/pages/index.astro`
- modified: `src/styles/forms.css`
- …and 1 more

## Redesign the site as an evening sky with clouds (#2)

2026-12-23 22:51 · Vianz · [`7ee9789`](https://github.com/Viaanz/QA-Core/commit/7ee97893242f3ddb2628c07d8bb8de09fccd32ae)

Changes: the whole site and the panel move to a dark blue evening palette with clouds. The logo, contact block, footer, form fields and pricing cards have a new look.
Introduces: a header with drop-down menus, a sign-in button in the hero, a new steps section, and highlighting of the pricing card and button under the pointer.

**Files:**

- modified: `package-lock.json`
- modified: `package.json`
- modified: `public/favicon.svg`
- modified: `src/components/forms/AuthCard.astro`
- modified: `src/components/layout/Footer.astro`
- modified: `src/components/layout/Header.astro`
- modified: `src/components/layout/Logo.astro`
- added: `src/components/sections/Cloud.astro`
- modified: `src/components/sections/Contact.astro`
- modified: `src/components/sections/Hero.astro`
- modified: `src/components/sections/Pricing.astro`
- modified: `src/components/sections/Racks.astro`
- modified: `src/components/sections/Services.astro`
- modified: `src/components/sections/Testimonials.astro`
- modified: `src/components/sections/Workflow.astro`
- modified: `src/data/site.ts`
- modified: `src/layouts/Base.astro`
- modified: `src/layouts/PanelLayout.astro`
- modified: `src/locales/en.ts`
- modified: `src/pages/panel/settings.astro`
- …and 4 more

## Add the QA-Core website

2026-12-23 22:24 · Vianz · [`f6fc301`](https://github.com/Viaanz/QA-Core/commit/f6fc30156f34b0ef6d75bc86f8544a8c4a6f8b16)

Changes: extends the README with setup steps, a map of the source files, steps for adding a language and testing notes.
Introduces: an Astro site for a fictional cloud platform. The public page has a header, hero, services, pricing, sample quotes, questions, a contact form and a footer. Sign-up and sign-in lead to a panel with servers, usage charts, invoices, users and settings. All texts are in src/locales and all data stays in the browser.

**Files:**

- added: `.gitignore`
- modified: `README.md`
- added: `astro.config.mjs`
- added: `package-lock.json`
- added: `package.json`
- added: `public/favicon.svg`
- added: `src/components/forms/AuthCard.astro`
- added: `src/components/forms/Field.astro`
- added: `src/components/layout/Footer.astro`
- added: `src/components/layout/Header.astro`
- added: `src/components/layout/Logo.astro`
- added: `src/components/sections/Contact.astro`
- added: `src/components/sections/Faq.astro`
- added: `src/components/sections/Hero.astro`
- added: `src/components/sections/Pricing.astro`
- added: `src/components/sections/Racks.astro`
- added: `src/components/sections/Services.astro`
- added: `src/components/sections/Testimonials.astro`
- added: `src/components/sections/Workflow.astro`
- added: `src/data/catalog.ts`
- …and 23 more

## Simplify changelog header

2026-12-23 20:56 · Viaanz · [`7bf30aa`](https://github.com/Viaanz/QA-Core/commit/7bf30aaaabd65cd33d1798a4ba68ca40608f4f2c)

Changes: removes the note under the changelog title.

**Files:**

- modified: `scripts/changelog.py`

## Add automatic changelog

2026-12-23 20:53 · Viaanz · [`30f05f9`](https://github.com/Viaanz/QA-Core/commit/30f05f9d0404a38c8acbc7aa174c39024093641d)

Changes: first commit, sets up the repository structure.
Introduces: a workflow that records the description and file list of every commit in CHANGELOG.md after each push to main, and a README with a commit description template.

**Files:**

- added: `.github/workflows/changelog.yml`
- added: `README.md`
- added: `scripts/changelog.py`
