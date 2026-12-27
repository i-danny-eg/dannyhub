import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../repo');
const shots = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../shots');
fs.mkdirSync(shots, { recursive: true });

// The only outside links the site is allowed to carry: DannyHub's own accounts,
// each checked live before it was added.
const ALLOWED_EXTERNAL = new Set([
  'https://x.com/dannyhubhq',
  'https://www.instagram.com/danny.hub.eg/',
  'https://www.youtube.com/@dannyhubhq',
  'https://github.com/dannyhubhq',
  'https://www.facebook.com/danny.hub.eg/',
  'https://www.linkedin.com/in/youssefdanny/',
]);

const PAGES = ['index.html', 'about.html', 'products.html', 'contact.html', 'privacy.html', 'terms.html', 'cookie-policy.html', '404.html'];
const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--allow-file-access-from-files', '--font-render-hinting=none'],
});

const problems = [];
const notes = [];

for (const vp of VIEWPORTS) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 2 });
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') consoleErrors.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`));
  page.on('requestfailed', (req) => consoleErrors.push(`requestfailed: ${req.url()} ${req.failure()?.errorText}`));

  for (const file of PAGES) {
    const url = 'file://' + path.join(root, file);
    await page.goto(url, { waitUntil: 'load' });
    await new Promise((r) => setTimeout(r, 250));

    const info = await page.evaluate(() => {
      const links = [...document.querySelectorAll('a')].map((a) => ({
        href: a.getAttribute('href'),
        text: a.textContent.trim(),
        visible: !!(a.offsetWidth || a.offsetHeight || a.getClientRects().length),
      }));
      const imgs = [...document.querySelectorAll('img')].map((i) => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 }));
      const overflow = [];
      const vw = window.innerWidth;
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const style = getComputedStyle(el);
        if (style.position === 'fixed' || style.visibility === 'hidden' || style.display === 'none') continue;
        if (r.right > vw + 1 || r.left < -1) {
          overflow.push(`${el.tagName.toLowerCase()}.${el.className || ''} right=${Math.round(r.right)} left=${Math.round(r.left)}`);
        }
      }
      const header = document.querySelector('.site-header').getBoundingClientRect();
      const main = document.querySelector('main').getBoundingClientRect();
      return {
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content || '',
        docScrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        bodyScrollWidth: document.body.scrollWidth,
        links,
        imgs,
        overflow: overflow.slice(0, 8),
        headerHeight: Math.round(header.height),
        mainTop: Math.round(main.top),
        h1: document.querySelector('h1')?.textContent.trim() || '',
      };
    });

    if (!info.title) problems.push(`${file} @${vp.name}: missing title`);
    if (!info.description || info.description.length < 50) problems.push(`${file} @${vp.name}: weak meta description`);
    if (info.docScrollWidth > info.innerWidth + 1) problems.push(`${file} @${vp.name}: horizontal scroll ${info.docScrollWidth} > ${info.innerWidth}`);
    if (info.overflow.length) problems.push(`${file} @${vp.name}: elements outside viewport -> ${info.overflow.join(' | ')}`);
    if (info.mainTop < info.headerHeight - 1) problems.push(`${file} @${vp.name}: content starts under header (${info.mainTop} < ${info.headerHeight})`);
    if (!info.h1) problems.push(`${file} @${vp.name}: no h1`);

    for (const img of info.imgs) {
      if (!img.ok) problems.push(`${file} @${vp.name}: image not loaded -> ${img.src}`);
    }

    for (const link of info.links) {
      const href = link.href || '';
      if (!href || href === '#') {
        problems.push(`${file} @${vp.name}: empty or placeholder link (${link.text})`);
        continue;
      }
      if (href.startsWith('mailto:')) {
        if (href !== 'mailto:contact@dannyhub.cc.cd' && href !== 'mailto:hello@dannyhub.cc.cd') problems.push(`${file}: unexpected mailto ${href}`);
        continue;
      }
      if (href.startsWith('#')) {
        const id = href.slice(1);
        const exists = await page.evaluate((i) => !!document.getElementById(i), id);
        if (!exists) problems.push(`${file} @${vp.name}: broken anchor ${href}`);
        continue;
      }
      if (href.startsWith('http')) {
        if (href.startsWith('https://dannyhub.cc.cd/')) continue; // the site's own published URL
        if (ALLOWED_EXTERNAL.has(href)) continue;
        problems.push(`${file}: external link ${href}`);
        continue;
      }
      const target = path.resolve(path.dirname(path.join(root, file)), href.split('#')[0]);
      if (!fs.existsSync(target)) problems.push(`${file} @${vp.name}: link target missing ${href}`);
    }

    if (consoleErrors.length) {
      for (const e of consoleErrors) problems.push(`${file} @${vp.name}: console ${e}`);
      consoleErrors.length = 0;
    }

    if (vp.name === 'desktop' || vp.name === 'mobile') {
      await page.screenshot({ path: path.join(shots, `${file.replace('.html', '')}-${vp.name}.png`), fullPage: true });
    }
  }
  await page.close();
}

// Mobile menu behaviour
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(root, 'index.html'), { waitUntil: 'load' });
  const toggleVisible = await page.evaluate(() => {
    const t = document.querySelector('.nav-toggle');
    return !!(t.offsetWidth || t.offsetHeight);
  });
  if (!toggleVisible) problems.push('mobile: nav toggle not visible at 390px');

  await page.click('.nav-toggle');
  await new Promise((r) => setTimeout(r, 350));
  const opened = await page.evaluate(() => {
    const m = document.getElementById('mobile-menu');
    const t = document.querySelector('.nav-toggle');
    const cs = getComputedStyle(m);
    const r = m.getBoundingClientRect();
    return {
      expanded: t.getAttribute('aria-expanded'),
      visibility: cs.visibility,
      opacity: cs.opacity,
      height: Math.round(r.height),
      links: [...m.querySelectorAll('a')].map((a) => a.textContent.trim()),
      bodyOverflow: getComputedStyle(document.body).overflow,
    };
  });
  if (opened.expanded !== 'true') problems.push('mobile: aria-expanded not true after open');
  if (opened.visibility !== 'visible' || opened.opacity !== '1' || opened.height < 100) problems.push(`mobile: menu not visible after open ${JSON.stringify(opened)}`);
  if (!opened.links.includes('About')) problems.push('mobile: menu links missing');
  await page.screenshot({ path: path.join(shots, 'mobile-menu-open.png') });

  // Escape closes
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 350));
  const closed = await page.evaluate(() => {
    const m = document.getElementById('mobile-menu');
    const t = document.querySelector('.nav-toggle');
    return { expanded: t.getAttribute('aria-expanded'), visibility: getComputedStyle(m).visibility, overflow: getComputedStyle(document.body).overflow };
  });
  if (closed.expanded !== 'false' || closed.visibility !== 'hidden') problems.push(`mobile: escape did not close menu ${JSON.stringify(closed)}`);
  if (closed.overflow === 'hidden') problems.push('mobile: body scroll still locked after close');

  // Open and click About -> navigates
  await page.click('.nav-toggle');
  await new Promise((r) => setTimeout(r, 300));
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('#mobile-menu a[href="about.html"]')]);
  const url = page.url();
  if (!url.endsWith('about.html')) problems.push(`mobile: menu link did not navigate (${url})`);
  const afterNav = await page.evaluate(() => getComputedStyle(document.body).overflow);
  if (afterNav === 'hidden') problems.push('mobile: body scroll locked after navigating from menu');

  // Desktop: toggle hidden, nav visible
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(root, 'index.html'), { waitUntil: 'load' });
  const desktop = await page.evaluate(() => {
    const t = document.querySelector('.nav-toggle');
    const n = document.querySelector('.nav');
    return { toggle: getComputedStyle(t).display, nav: getComputedStyle(n).display };
  });
  if (desktop.toggle !== 'none') problems.push('desktop: toggle still displayed');
  if (desktop.nav !== 'flex') problems.push('desktop: nav not displayed');

  // Desktop nav link navigation
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.nav a[href="products.html"]')]);
  if (!page.url().endsWith('products.html')) problems.push('desktop: nav link did not navigate');

  // favicon requests
  const iconStatus = await page.evaluate(async () => {
    const res = await fetch('assets/img/favicon.svg');
    const res2 = await fetch('assets/img/favicon.ico');
    return [res.status, res2.status];
  });
  if (iconStatus.some((s) => s !== 200)) problems.push(`favicon fetch status ${iconStatus}`);

  await page.close();
}

await browser.close();

console.log('PAGES:', PAGES.join(', '));
console.log('PROBLEMS:', problems.length);
for (const p of problems) console.log(' -', p);
if (!problems.length) console.log('ALL CHECKS PASSED');
