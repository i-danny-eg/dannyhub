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
  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img class="brand-mark" src="assets/img/mark.svg" alt="" width="28" height="28">
            <span class="brand-name">DannyHub</span>
          </a>
          <p>${SITE.tagline}</p>
        </div>

        <div class="footer-cols">
          <div class="footer-col">
            <h2>Company</h2>
            <ul>
              <li><a href="about.html">About</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h2>Products</h2>
            <ul>
              <li><a href="products.html">Products</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h2>Legal</h2>
            <ul>
              <li><a href="privacy.html">Privacy Policy</a></li>
              <li><a href="terms.html">Terms of Service</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h2>Connect</h2>
            <ul>
              <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
              <li><a href="https://www.instagram.com/danny.hub.eg/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.facebook.com/danny.hub.eg/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://x.com/dannyhubhq" target="_blank" rel="noopener noreferrer">X</a></li>
              <li><a href="https://www.linkedin.com/in/youssefdanny/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://www.youtube.com/@dannyhubhq" target="_blank" rel="noopener noreferrer">YouTube</a></li>
              <li><a href="https://github.com/dannyhubhq" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>${SITE.copyright}</p>
        <a href="#top">Back to top</a>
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
