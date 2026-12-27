export const pages = [];
const add = (p) => pages.push(p);

add({
  file: 'index.html',
  active: '',
  title: 'DannyHub — Building new digital products',
  description:
    'DannyHub is a product company building new digital products, from first idea to daily use. See what we do and how to get in touch.',
  body: `    <section class="hero">
      <div class="container">
        <p class="eyebrow">Company</p>
        <h1 class="display">Digital products, built to earn their place.</h1>
        <p class="lead">DannyHub is a product company building digital products, from first idea to real use. We focus on one thing: making useful software carefully, then improving it until it earns a place in people's everyday lives.</p>
        <div class="btn-row hero-actions">
          <a class="btn btn--primary" href="contact.html">Contact us</a>
          <a class="btn btn--ghost" href="#what-we-do">What we do</a>
        </div>
        <div class="hero-meta">
          <span>Design</span>
          <span>Software engineering</span>
          <span>Platform and operations</span>
        </div>
      </div>
    </section>

    <section class="section" id="what-we-do">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">What we do</p>
            <h2 class="h2">One team, from the first sketch to the running product.</h2>
          </div>
          <p class="lead">Everything a new product needs sits in one place: the thinking behind it, the engineering that makes it real, and the work of keeping it healthy after launch.</p>
        </div>

        <div class="grid grid--2">
          <article class="card">
            <span class="card-index">01</span>
            <h3 class="h3">Product design</h3>
            <p>We start with the problem, not the interface. Research, product strategy and interaction design decide what gets built and how it feels to use.</p>
          </article>
          <article class="card">
            <span class="card-index">02</span>
            <h3 class="h3">Software engineering</h3>
            <p>Web, mobile and server-side systems built to be maintained. We write the code, run the release process and keep improving what we ship.</p>
          </article>
          <article class="card">
            <span class="card-index">03</span>
            <h3 class="h3">Platform and infrastructure</h3>
            <p>Hosting, data and the internal tooling behind each product. We set the foundations so a product can grow without being rebuilt.</p>
          </article>
          <article class="card">
            <span class="card-index">04</span>
            <h3 class="h3">Product operations</h3>
            <p>Support, monitoring and the small decisions that keep a product working well long after the first release.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--surface">
      <div class="container">
        <p class="statement">Every product begins as a blank page and an idea that is not quite clear yet. Our work is to make it <strong>clear, reliable and worth using</strong>.</p>
      </div>
    </section>

    <section class="section" id="contact">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">Contact</p>
            <h2 class="h2">Start a conversation.</h2>
          </div>
          <p class="lead">Questions about the company, our products, or working with us all reach the same inbox.</p>
        </div>

        <div class="contact-card">
          <div>
            <span class="contact-label">Email</span>
            <a class="contact-mail" href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a>
            <p class="contact-note">Messages sent here reach the company directly.</p>
          </div>
          <a class="btn btn--ghost" href="contact.html">Contact page</a>
        </div>
      </div>
    </section>
`,
});

add({
  file: 'about.html',
  active: 'about',
  title: 'About — DannyHub',
  description:
    'DannyHub is a product company. Read about the company, its vision and the way it builds new digital products.',
  body: `    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">About</p>
        <h1 class="display">A company built to make new products.</h1>
        <p class="lead">DannyHub is an independent product company. Everything we make carries our own name, and we stay answerable for it long after release.</p>
        <div class="hero-meta">
          <span>Building since 2020</span>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="statement-block">
          <p class="eyebrow">Products</p>
          <h2 class="h2">Products we are responsible for.</h2>
          <p class="lead">We build products of our own and stay with them from the first sketch to the years after launch. The first ones are in development now.</p>
          <a class="text-link" href="products.html">See the Products page</a>
        </div>
      </div>
    </section>

    <section class="section section--surface">
      <div class="container">
        <div class="split">
          <div>
            <p class="eyebrow">Our vision</p>
            <h2 class="h2">A few products that last.</h2>
          </div>
          <div class="stack">
            <p>We believe the most useful digital products come from teams that understand one problem deeply, rather than from broad platforms trying to cover everything at once. That is the kind of company we are building.</p>
            <p>Our aim is a family of products that share the same standards: a clear purpose, careful engineering, and a life that continues well past launch. We would rather make a few things that last than many that do not.</p>
            <p>As the company grows, those standards stay the same. Anything published under the DannyHub name should be something we would still be willing to sign our name to years later.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">How we work</p>
            <h2 class="h2">Four principles we keep to.</h2>
          </div>
          <p class="lead">They are simple, and they settle most of the day-to-day questions that come up while a product is being built.</p>
        </div>

        <div class="grid grid--2">
          <article class="card">
            <span class="card-index">01</span>
            <h3 class="h3">Start with the problem</h3>
            <p>Before any interface, we work out what someone actually needs and where the current options fall short. If the problem is not clear, we keep asking.</p>
          </article>
          <article class="card">
            <span class="card-index">02</span>
            <h3 class="h3">Build in small steps</h3>
            <p>We work in short cycles and use what we learn to decide what comes next. Nothing sits in a drawer for months waiting to be perfect.</p>
          </article>
          <article class="card">
            <span class="card-index">03</span>
            <h3 class="h3">Own the whole product</h3>
            <p>Design, engineering and operations are one team here. The people who build a product are the same people who keep it running.</p>
          </article>
          <article class="card">
            <span class="card-index">04</span>
            <h3 class="h3">Take the long view</h3>
            <p>A product is judged by how it holds up after launch. We plan for maintenance, change and the years that follow.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="cta-band">
      <div class="container cta-inner">
        <div>
          <p class="eyebrow">Get in touch</p>
          <h2 class="h2">Questions about the company?</h2>
        </div>
        <div class="btn-row">
          <a class="btn btn--primary" href="contact.html">Contact DannyHub</a>
          <a class="btn btn--ghost" href="products.html">See products</a>
        </div>
      </div>
    </section>
`,
});

add({
  file: 'products.html',
  active: 'products',
  title: 'Products — DannyHub',
  description:
    'DannyHub products are in development. New products will be announced here when they are ready.',
  body: `    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Products</p>
        <h1 class="display">New products are in development.</h1>
        <p class="lead">We are building the first DannyHub products now. They are not public yet.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="split">
          <div>
            <p class="eyebrow">Status</p>
            <h2 class="h2">In development, not yet released.</h2>
            <p class="lead" style="margin-top: 20px; max-width: 40ch;">We are not publishing names, dates or features in advance. When a product is ready, this page will be the first place it appears, with everything needed to use it.</p>
          </div>
          <div class="panel">
            <h3 class="h3">What to expect</h3>
            <ul class="bullet-list">
              <li>Each product will be announced on this page first, with its own description, its purpose and how to use it.</li>
              <li>Announcements will come when a product is ready for real use, not before.</li>
            </ul>
            <p>Official announcements are published on this website. Our official platform accounts are linked in the footer.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-band">
      <div class="container cta-inner">
        <div>
          <p class="eyebrow">Contact</p>
          <h2 class="h2">Want to hear when something ships?</h2>
        </div>
        <div class="btn-row">
          <a class="btn btn--primary" href="contact.html">Contact DannyHub</a>
        </div>
      </div>
    </section>
`,
});

add({
  file: 'contact.html',
  active: 'contact',
  title: 'Contact — DannyHub',
  description:
    'Contact DannyHub by email for questions about the company, its products and working with us.',
  body: `    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Contact</p>
        <h1 class="display">Contact DannyHub.</h1>
        <p class="lead">Write to us about the company, our products, or anything you would like to ask. Your message reaches the company directly.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-card">
          <div>
            <span class="contact-label">Email</span>
            <a class="contact-mail" href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a>
            <p class="contact-note">Messages sent to this address arrive in the DannyHub inbox, and anything that needs a reply gets one.</p>
          </div>
          <a class="btn btn--primary" href="mailto:contact@dannyhub.cc.cd">Write an email</a>
        </div>
      </div>
    </section>

    <section class="section section--tight section--surface">
      <div class="container">
        <div class="split">
          <div>
            <p class="eyebrow">Details</p>
            <h2 class="h2">Company information.</h2>
          </div>
          <div>
            <dl class="details">
              <div>
                <dt>Company</dt>
                <dd>DannyHub</dd>
              </div>
              <div>
                <dt>Since</dt>
                <dd>2020</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>Alexandria, Egypt</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a></dd>
              </div>
              <div>
                <dt>Official website</dt>
                <dd><a href="https://dannyhub.cc.cd/">dannyhub.cc.cd</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
`,
});

add({
  file: 'privacy.html',
  active: '',
  title: 'Privacy Policy — DannyHub',
  description:
    'How DannyHub handles information collected through this website and through email, and the rights you have over it.',
  body: `    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Legal</p>
        <h1 class="display">Privacy Policy</h1>
        <p class="lead">How DannyHub handles information when you visit this website or write to us.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="prose">
          <div class="legal-meta">
            <span>Last updated: 26 December 2026</span>
            <span>Applies to: contact@dannyhub.cc.cd</span>
          </div>

          <p>This Privacy Policy explains how DannyHub ("DannyHub", "we", "us" or "our") handles information when you visit this website or contact us by email. It applies to this website and to the email we receive through the address published on it. It does not apply to any other website or service.</p>

          <nav class="legal-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              <li><a href="#who-we-are">Who we are</a></li>
              <li><a href="#information-you-provide">Information you provide</a></li>
              <li><a href="#technical-information">Technical information</a></li>
              <li><a href="#cookies">Cookies</a></li>
              <li><a href="#how-we-use">How we use information</a></li>
              <li><a href="#legal-bases">Legal bases</a></li>
              <li><a href="#sharing">When we share information</a></li>
              <li><a href="#transfers">International transfers</a></li>
              <li><a href="#retention">How long we keep information</a></li>
              <li><a href="#security">Security</a></li>
              <li><a href="#your-rights">Your rights</a></li>
              <li><a href="#children">Children</a></li>
              <li><a href="#other-sites">Other websites</a></li>
              <li><a href="#changes">Changes to this policy</a></li>
              <li><a href="#contact">Contact</a></li>
            </ol>
          </nav>

          <h2 id="who-we-are">1. Who we are</h2>
          <p>DannyHub is a product company that builds digital products. For the purposes of applicable data protection law, DannyHub is the controller of the personal information described in this policy, which means we decide why and how it is used.</p>
          <p>You can reach us about anything in this policy at <a href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a>.</p>

          <h2 id="information-you-provide">2. Information you provide</h2>
          <p>When you send us an email, we receive the information you choose to include: your email address, your name if you give it, the content of your message, and any files you attach. We may also receive technical information that your email provider includes with the message, such as the time it was sent.</p>
          <p>This website has no account, login, payment or newsletter function. We do not ask for any information through the site itself, and we do not collect information from you in any other way.</p>
          <p>Please do not send sensitive information, such as identity documents, financial details or health information, unless we have asked for it and you are comfortable doing so.</p>

          <h2 id="technical-information">3. Technical information</h2>
          <p>Like most websites, this site is delivered by a hosting provider that records standard technical information when pages are requested. That information typically includes the IP address the request came from, the date and time, the page or file requested, the page you came from, and the browser and operating system identified in the request.</p>
          <p>These records are used to deliver the site, keep it secure, diagnose faults and understand in general terms how the site is used. We do not use them to build profiles of individual visitors, and we do not combine them with the content of your emails.</p>

          <h2 id="cookies">4. Cookies</h2>
          <p>This website does not set cookies for analytics, advertising or tracking, and it does not include third-party tracking scripts, pixels or social media widgets. The fonts, styles and scripts used here are served from this website itself rather than from external services, so loading a page does not send your information to another company.</p>
          <p>Your browser may keep its own copies of pages you have visited in its cache. That is controlled by your browser settings, not by us. Our hosting provider may use strictly necessary technical measures to deliver the site and protect it from abuse.</p>
          <p>If we ever introduce cookies that are not strictly necessary, we will ask for your consent before they are set and update this policy at the same time.</p>

          <h2 id="how-we-use">5. How we use information</h2>
          <p>We use the information described above only to:</p>
          <ul>
            <li>read and answer your message, and continue the conversation if there is one;</li>
            <li>operate, maintain and secure this website;</li>
            <li>understand and fix faults, and keep the site working reliably;</li>
            <li>comply with legal obligations, and establish, exercise or defend legal claims.</li>
          </ul>
          <p>We do not sell personal information, we do not rent or share email addresses for marketing, and we do not use your correspondence for advertising.</p>

          <h2 id="legal-bases">6. Legal bases</h2>
          <p>Where data protection law requires us to identify a legal basis for processing, we rely on:</p>
          <ul>
            <li><strong>Legitimate interests</strong> in operating a website, answering the messages we receive, and keeping our systems secure;</li>
            <li><strong>Consent</strong>, where you have given it for a specific purpose, which you can withdraw at any time;</li>
            <li><strong>Legal obligation</strong>, where we are required to process or retain information by law.</li>
          </ul>
          <p>You can object to processing based on legitimate interests at any time by writing to us at the address in section 15.</p>

          <h2 id="sharing">7. When we share information</h2>
          <p>We share information only where it is necessary, and only with:</p>
          <ul>
            <li>the provider that hosts this website, which processes technical request data on our behalf;</li>
            <li>the provider that operates the email address we publish, which processes messages in the course of delivering and storing them;</li>
            <li>professional advisers, authorities or courts, where the law requires it, or where it is necessary to protect our rights, property or safety, or those of someone else.</li>
          </ul>
          <p>These providers act under their own terms and privacy policies, and they are permitted to use the information only to provide their service to us or as the law requires.</p>

          <h2 id="transfers">8. International transfers</h2>
          <p>Our hosting and email providers may store or process information in countries other than the one you are writing from. Where information is transferred internationally, we rely on the safeguards those providers have put in place for such transfers, such as standard contractual clauses.</p>

          <h2 id="retention">9. How long we keep information</h2>
          <p>We keep email correspondence for as long as it is needed to deal with your enquiry, and for a reasonable period afterwards so that we have a record of the conversation. Technical logs are kept by our hosting provider for the limited period that provider retains them. When information is no longer needed for these purposes, it is deleted or anonymised.</p>

          <h2 id="security">10. Security</h2>
          <p>We take reasonable technical and organisational measures to protect the information we hold, including serving this website over an encrypted connection (HTTPS) and limiting access to correspondence to those who need it. No method of transmission over the internet or method of storage is completely secure, so we cannot guarantee absolute security.</p>

          <h2 id="your-rights">11. Your rights</h2>
          <p>Depending on where you live, you may have the right to:</p>
          <ul>
            <li>ask for a copy of the personal information we hold about you;</li>
            <li>ask us to correct information that is inaccurate or incomplete;</li>
            <li>ask us to delete information we no longer have a lawful reason to keep;</li>
            <li>ask us to restrict or object to how we use information;</li>
            <li>receive information you gave us in a structured, portable format;</li>
            <li>withdraw consent you have given, without affecting processing that happened before you withdrew it.</li>
          </ul>
          <p>To use any of these rights, email <a href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a> and tell us what you would like us to do. We may need to confirm your identity before we act. You also have the right to complain to your local data protection authority.</p>

          <h2 id="children">12. Children</h2>
          <p>This website is not directed at children, and we do not knowingly collect personal information from children. If you believe that a child has sent us personal information, contact us and we will delete it.</p>

          <h2 id="other-sites">13. Other websites</h2>
          <p>This website does not link to third-party websites or embed third-party content. If that changes, this policy will be updated, and this policy will not apply to any site we do not operate.</p>

          <h2 id="changes">14. Changes to this policy</h2>
          <p>We may update this policy if the website or the way we handle information changes. The version published on this page is the current one, and the date at the top shows when it last changed. If a change is significant, we will make that clear on this page.</p>

          <h2 id="contact">15. Contact</h2>
          <p>Questions about this policy, or about how your information is handled, can be sent to <a href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a>. We will answer questions about privacy the same way we answer any other message.</p>
        </div>
      </div>
    </section>
`,
});

add({
  file: 'terms.html',
  active: '',
  title: 'Terms of Service — DannyHub',
  description:
    'The terms that apply to your use of the DannyHub website, its content and the information published on it.',
  body: `    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Legal</p>
        <h1 class="display">Terms of Service</h1>
        <p class="lead">The terms that apply when you use the DannyHub website.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="prose">
          <div class="legal-meta">
            <span>Last updated: 26 December 2026</span>
            <span>Applies to: this website</span>
          </div>

          <p>These Terms of Service ("Terms") govern your use of the DannyHub website. By using the site, you agree to these Terms. If you do not agree with them, please do not use the site.</p>

          <nav class="legal-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              <li><a href="#who-we-are">Who we are</a></li>
              <li><a href="#use-of-the-site">Use of the site</a></li>
              <li><a href="#prohibited-use">Prohibited use</a></li>
              <li><a href="#intellectual-property">Intellectual property</a></li>
              <li><a href="#products">Products and availability</a></li>
              <li><a href="#information">Information on this site</a></li>
              <li><a href="#external-links">External links</a></li>
              <li><a href="#warranties">Disclaimer of warranties</a></li>
              <li><a href="#liability">Limitation of liability</a></li>
              <li><a href="#changes">Changes</a></li>
              <li><a href="#governing-law">Governing law</a></li>
              <li><a href="#severability">Severability</a></li>
              <li><a href="#contact">Contact</a></li>
            </ol>
          </nav>

          <h2 id="who-we-are">1. Who we are</h2>
          <p>This website is operated by DannyHub, a product company that builds digital products. In these Terms, "DannyHub", "we", "us" and "our" refer to DannyHub, and "you" refers to the person using the site.</p>
          <p>You can contact us at <a href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a>.</p>

          <h2 id="use-of-the-site">2. Use of the site</h2>
          <p>You may view, read and print pages from this website for your own information and for legitimate business purposes. You may share links to the site. No other use is permitted without our prior written permission.</p>
          <p>You are responsible for the device, software and connection you use to reach the site, and for any charges your provider makes for that access.</p>

          <h2 id="prohibited-use">3. Prohibited use</h2>
          <p>When using this website, you must not:</p>
          <ul>
            <li>interfere with the operation of the site, or with any security or access control measure on it;</li>
            <li>attempt to gain access to any part of the site or its infrastructure that is not intentionally public;</li>
            <li>use automated means to copy, scrape, index or place load on the site in a way that affects its availability for others;</li>
            <li>introduce malicious code, or attempt to disrupt or damage the site or the systems that serve it;</li>
            <li>use the site in a way that breaks the law, infringes the rights of another person, or is misleading or fraudulent;</li>
            <li>claim or imply a connection with DannyHub that does not exist, including by copying the site or presenting its content as your own.</li>
          </ul>
          <p>We may restrict or block access to the site where we have reasonable grounds to believe these rules have been broken.</p>

          <h2 id="intellectual-property">4. Intellectual property</h2>
          <p>The DannyHub name, the DannyHub logo and wordmark, and the text, design, layout, graphics and code of this website are owned by DannyHub or used with permission, and are protected by copyright and other applicable intellectual property laws.</p>
          <p>Nothing on this site gives you a licence to use them. In particular, you may not copy, reproduce, modify, distribute, publish, sell or use them commercially without our prior written consent, except where the law expressly allows it.</p>

          <h2 id="products">5. Products and availability</h2>
          <p>DannyHub products are in development. Any description of a product on this website is provided for information only. It is not an offer, a promise that a product will be released, or a commitment to any particular feature, price, platform or date.</p>
          <p>We may develop, change, delay or withdraw products and any part of this website at any time without notice. Nothing on this site creates a contract between you and DannyHub for any product or service.</p>

          <h2 id="information">6. Information on this site</h2>
          <p>The content of this website is general information about DannyHub. It is not professional, legal, financial or technical advice, and you should not rely on it as a substitute for advice suited to your own circumstances. While we try to keep the site accurate and current, we do not promise that everything on it is complete, accurate or up to date at all times.</p>

          <h2 id="external-links">7. External links</h2>
          <p>This website may link to third-party websites and platforms. We are not responsible for their content, policies, or practices.</p>

          <h2 id="warranties">8. Disclaimer of warranties</h2>
          <p>This website is provided on an "as is" and "as available" basis. To the fullest extent permitted by law, we make no warranties, express or implied, about the site, including any warranty that it will be available without interruption or error, that defects will be corrected, or that it is accurate, complete or fit for a particular purpose.</p>
          <p>Nothing in these Terms excludes or limits any warranty or right that cannot be excluded or limited under the law that applies to you.</p>

          <h2 id="liability">9. Limitation of liability</h2>
          <p>To the fullest extent permitted by law, DannyHub is not liable for any indirect, incidental, special or consequential loss, or for any loss of profit, revenue, business, goodwill or data, arising out of or in connection with your use of, or inability to use, this website.</p>
          <p>Nothing in these Terms limits or excludes our liability for fraud or fraudulent misrepresentation, for death or personal injury caused by our negligence, or for any other liability that cannot be limited or excluded by law.</p>

          <h2 id="changes">10. Changes</h2>
          <p>We may change this website, and these Terms, at any time. The Terms that apply are the ones published on this page at the time you use the site, and the date at the top shows when they last changed. If you continue to use the site after a change, you accept the updated Terms.</p>
          <p>We may also suspend or withdraw the site, in whole or in part, without notice, including for maintenance or if we decide to stop operating it.</p>

          <h2 id="governing-law">11. Governing law</h2>
          <p>These Terms are governed by the laws of the Arab Republic of Egypt. The courts of the Arab Republic of Egypt have non-exclusive jurisdiction over any dispute arising from these Terms. If you have a concern, please write to us first at the address in section 13 so that we can try to resolve it directly.</p>

          <h2 id="severability">12. Severability</h2>
          <p>If any part of these Terms is found to be invalid or unenforceable, that part will be treated as removed, and the remaining parts will continue to apply in full.</p>

          <h2 id="contact">13. Contact</h2>
          <p>Questions about these Terms can be sent to <a href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a>.</p>
        </div>
      </div>
    </section>
`,
});

add({
  file: 'cookie-policy.html',
  active: '',
  title: 'Cookie Policy — DannyHub',
  description:
    'What cookies are, which ones this DannyHub website uses (none for tracking), and how to control cookies in your browser.',
  body: `    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Legal</p>
        <h1 class="display">Cookie Policy</h1>
        <p class="lead">What cookies are, and what this website does and does not use them for.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="prose">
          <div class="legal-meta">
            <span>Last updated: 27 December 2026</span>
            <span>Applies to: this website</span>
          </div>

          <p>This Cookie Policy explains how cookies and similar technologies are used on the DannyHub website, and how you can control them. It should be read together with our <a href="privacy.html">Privacy Policy</a>.</p>

          <h2 id="what-are-cookies">1. What cookies are</h2>
          <p>A cookie is a small text file that a website asks your browser to store. Cookies are used to remember something between page loads or between visits, such as a preference or a signed-in session. Similar technologies, such as local storage, do much the same thing and are covered by the same rules.</p>

          <h2 id="what-we-use">2. What this website uses</h2>
          <p>This website does not set cookies, and it does not use local storage or similar technologies. It sets no analytics, advertising or tracking cookies, and it includes no third-party tracking scripts, pixels or social media widgets.</p>
          <p>Because nothing beyond what is strictly necessary is stored, there is no cookie banner to accept: there is nothing optional to consent to.</p>

          <h2 id="hosting">3. Hosting records</h2>
          <p>The site is delivered by a hosting provider, which records standard technical information when pages are requested, such as the IP address the request came from, the time, the page requested and the browser identified in the request. Those are server logs, not cookies, and they are described in the <a href="privacy.html">Privacy Policy</a>.</p>

          <h2 id="third-parties">4. Links to other sites</h2>
          <p>Pages on this site link to our profiles on other platforms. Those platforms are separate websites with their own cookies and their own policies. Nothing from them loads on this site, so simply reading a page here does not share information with them; that only happens once you follow a link and arrive on their site.</p>

          <h2 id="control">5. How to control cookies</h2>
          <p>You can set your browser to block cookies, to delete the ones already stored, or to warn you before a cookie is saved. Every major browser offers these controls in its settings or preferences. Blocking cookies will not stop this website from working, because it does not depend on them.</p>

          <h2 id="changes">6. Changes to this policy</h2>
          <p>If this website ever introduces cookies that are not strictly necessary, we will ask for your consent before they are set and update this page at the same time. The date at the top shows when this policy last changed.</p>

          <h2 id="contact">7. Contact</h2>
          <p>Questions about this policy can be sent to <a href="mailto:contact@dannyhub.cc.cd">contact@dannyhub.cc.cd</a>.</p>
        </div>
      </div>
    </section>
`,
});

add({
  file: '404.html',
  active: '',
  title: 'Page not found — DannyHub',
  description:
    'The page you requested could not be found on the DannyHub website. Use the links to continue to the home page or contact us.',
  body: `    <section class="notfound">
      <div class="container">
        <span class="notfound-code">Error 404</span>
        <h1 class="display">This page does not exist.</h1>
        <p class="lead">The link may be out of date, or the page may have moved. Everything else is still where you left it.</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="index.html">Back to home</a>
          <a class="btn btn--ghost" href="contact.html">Contact us</a>
        </div>
      </div>
    </section>
`,
});
