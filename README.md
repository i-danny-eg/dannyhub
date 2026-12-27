# DannyHub website

The official DannyHub website: a static site with no build dependencies at runtime.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About |
| `products.html` | Products |
| `contact.html` | Contact |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms of Service |
| `404.html` | Not found (served by the host for unknown paths) |

## Structure

```
assets/css/site.css      All styles
assets/js/site.js        Mobile menu, sticky header state
assets/fonts/            Self-hosted Inter (Latin subset, SIL OFL 1.1)
assets/img/              Wordmark, favicon set, social image
src/layout.mjs           Shared head, header and footer
src/pages.mjs            Page content
src/build.mjs            Writes the HTML pages from the templates
test/check.mjs           Headless checks: links, console errors, overflow, mobile menu
```

## Editing

The HTML pages are generated from `src/`. Edit `src/layout.mjs` or `src/pages.mjs`, then:

```bash
node src/build.mjs
```

That rewrites the seven HTML files in the repository root. The CSS, JavaScript and images are edited directly.

## Checks

```bash
npm install          # installs puppeteer-core for the checks
node test/check.mjs  # needs Google Chrome at /usr/bin/google-chrome
```

The script loads every page at mobile, tablet and desktop widths and reports broken links, missing images, console errors, horizontal overflow and mobile menu faults.

## Hosting

Deployed with GitHub Pages from the `main` branch, repository root. There is no build step on the host: the HTML files in this repository are the live pages.

The site uses relative links throughout, so it works from a repository subpath as well as from a domain root. The published site is served at https://www.dannyhub.cc.cd, which is set as the Pages custom domain and recorded in the `CNAME` file.

## Notes

- The contact page uses the published email address rather than a form, so nothing on the site is a dead end.
- Fonts are served from this repository; the site makes no third-party requests and sets no cookies.
