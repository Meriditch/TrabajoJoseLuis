# Margin Books

Margin Books — a modern classic multipage website with useful directories, detailed content and progressive enhancement.

## Use the HTML edition

Open index.html or upload the complete HTML folder to any static host. Keep all relative paths intact. No Node runtime or build is needed. Configure unknown URLs to serve 404.html with HTTP 404.

## Develop the standalone Astro edition

Use Node.js 22.23.4 or newer and npm 9.6.5 or newer. Run `npm ci`, `npm run check` and `npm run build`. `npm run dev` starts development. Upload the complete dist/ directory after a production build. The source ZIP includes an exact standalone lockfile and vendored template kit; no factory repository or service account is needed.

In the factory use `pnpm --filter @templates/margin-books check` and `pnpm --filter @templates/margin-books build`. Dependencies are pinned to Astro 7.4.4, @astrojs/check 0.9.12 and TypeScript 6.0.3.

## Included pages

10 pages: index.html, bookshop.html, books.html, orchard-notebook.html, reading-lists.html, events.html, reading-evening.html, ordering.html, visit.html, 404.html. All except 404 are indexable when configured for production.

## Edit the content

Edit src/pages/ for page copy, src/site.ts for navigation, contact and directories, src/theme.css for the visual design and src/browser.js for interactions. Book records are in src/books.json and original covers in src/components/Cover.astro. Keep book IDs, cover fields, filters, reading-list records and enquiry options aligned. Template.json inventories the final page set.

The six book titles, author names, descriptions, cover drawings, formats and prices are original fictional concepts. No real publisher, edition, ISBN, author biography or stock is claimed. Event titles/dates are illustrative. Replace them with accurate, authorised publications and programme information before launch.

## Interactions

- Combined keyword, genre and format book filters
- Browser-local reading list with persistence and storage-failure feedback
- Complete original book concept and fictional event profile
- Event-type filters and ordering questions
- Book/event-aware reviewable email drafts

Directory content remains visible without JavaScript. Enhancement controls start hidden. Enquiry submit starts both hidden and disabled until its handler is installed. Native validation runs before an encoded mailto draft appears; the visitor must explicitly open and review it. No message is automatically sent or saved, and no order, appointment or event place is confirmed. Query selections accept known options only; editing any field hides the previous draft. Direct email links remain available without JavaScript. Replace the .example recipient with a monitored address before use. No form backend is included.

The reading list stores recognised book IDs only in localStorage under margin:reading-list:v1. It supports removal, clearing and external storage events; malformed or unavailable storage produces feedback and a temporary in-page list. No list is sent to a shop or synchronised across devices. Saving a book is not ordering it.

The native image dialog supports previous/next controls, arrow keys, Escape and focus return where linked gallery images are present. Print controls hide navigation and form controls; FAQs expand for printing and restore afterwards.

## Production metadata

Build with PUBLIC_SITE_URL set to your real absolute URL, including a trailing slash and any deployment folder. Canonical/social URLs, robots.txt and sitemap.xml use it. Without a domain, the portable build omits invented canonical/social URLs and sitemaps. PUBLIC_PREVIEW=true makes all preview pages noindex and omits robots/sitemap. The 404 is always noindex and has no canonical; configure the host's HTTP 404 response separately.

## Assets, accessibility and maintenance

All photos and fonts are local. Responsive AVIF sources accompany WebP fallbacks at 480/800/1120/1920px; replace both formats and maintain intrinsic dimensions and accurate alt text. Keep social.jpg, favicon and image credits aligned. Photos show separate settings, not verified premises or staff.

Retain readable typography, labelled fields, visible focus and natural accessible names that contain visible control text. Test your own copy at narrow widths and zoom, with keyboard, no JavaScript and print. Original code, writing, logos and catalogue drawings are MIT; photography and fonts retain their separate terms in ASSETS.md and local OFL notices.
