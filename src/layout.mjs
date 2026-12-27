export const SITE = {
  name: 'DannyHub',
  base: 'https://dannyhub.cc.cd/',
  email: 'contact@dannyhub.cc.cd',
  copyright: '© 2020–2026 DannyHub. All rights reserved.',
  tagline: 'A product company building new digital products from first idea to daily use.',
};

const navItems = [
  { href: 'about.html', label: 'About', key: 'about' },
  { href: 'products.html', label: 'Products', key: 'products' },
  { href: 'contact.html', label: 'Contact', key: 'contact' },
];

function current(active, key) {
  return active === key ? ' aria-current="page"' : '';
}

function header(active) {
  return `  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <img class="brand-mark" src="assets/img/mark.svg" alt="" width="28" height="28">
        <span class="brand-name">DannyHub</span>
      </a>

      <nav class="nav" aria-label="Primary">
${navItems.map((item) => `        <a href="${item.href}"${current(active, item.key)}>${item.label}</a>`).join('\n')}
      </nav>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
        <span class="nav-toggle-bars"><span></span><span></span><span></span></span>
      </button>
    </div>

    <div class="mobile-menu" id="mobile-menu">
      <ul>
${navItems.map((item) => `        <li><a href="${item.href}"${current(active, item.key)}>${item.label}</a></li>`).join('\n')}
        <li><a class="menu-mail" href="mailto:${SITE.email}">${SITE.email}</a></li>
      </ul>
    </div>
  </header>`;
}

function footer() {
  const social = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/youssefdanny/',
      path: '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/>',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/danny.hub.eg/',
      path: '<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.1" cy="6.9" r="1.15"/>',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/danny.hub.eg/',
      path: '<path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94z"/>',
    },
    {
      label: 'X',
      href: 'https://x.com/dannyhubhq',
      path: '<path d="M17.53 3h3.02l-6.6 7.54L21.75 21h-5.9l-4.62-6.04L5.94 21H2.92l7.06-8.07L2.25 3h6.05l4.18 5.52L17.53 3zm-1.06 16.2h1.67L7.6 4.72H5.8l10.67 14.48z"/>',
    },
  ];

  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img class="brand-mark" src="assets/img/mark.svg" alt="" width="28" height="28">
            <span class="brand-name">DannyHub</span>
          </a>
          <p>DannyHub is an independent digital product company based in Alexandria, Egypt. We build and grow our own products, from first idea to real use.</p>
          <p class="footer-loc">Alexandria, Egypt</p>
          <ul class="footer-social">
${social.map((s) => `            <li><a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" title="${s.label}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="currentColor">${s.path}</svg></a></li>`).join('\n')}
          </ul>
        </div>

        <nav class="footer-col" aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><a href="about.html">About</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </nav>

        <div class="footer-col">
          <h2>Legal</h2>
          <ul>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms of Service</a></li>
            <li><a href="cookie-policy.html">Cookie Policy</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h2>Contact</h2>
          <ul>
            <li><a href="mailto:hello@dannyhub.cc.cd">hello@dannyhub.cc.cd</a></li>
            <li><span>Alexandria, Egypt</span></li>
            <li><a href="contact.html">Contact us</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>${SITE.copyright}</p>
        <a href="#top" class="to-top">Back to top <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3"/><path d="M3.5 7.5 8 3l4.5 4.5"/></svg></a>
      </div>
    </div>
  </footer>`;
}

export function page({ title, description, active = '', body, bodyId = 'top', file = 'index.html' }) {
  const canonical = SITE.base + (file === 'index.html' ? '' : file);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#ffffff">
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="DannyHub">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE.base}assets/img/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${SITE.base}assets/img/og-image.png">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="assets/img/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="icon" href="assets/img/favicon-16.png" sizes="16x16" type="image/png">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="stylesheet" href="assets/css/site.css">
</head>
<body id="${bodyId}">
${header(active)}

  <main id="main">
${body}
  </main>

${footer()}

  <script src="assets/js/site.js" defer></script>
</body>
</html>
`;
}
