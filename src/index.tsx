import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './public' }))
app.use('/favicon.png', serveStatic({ path: './public/static/logo_full_ink.png' }))

// ============================================================
// ANALYTICS CONFIGURATION — paste your IDs here (single place)
// ============================================================
const GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX'        // <-- replace with your GA4 Measurement ID
const CLARITY_PROJECT_ID = 'XXXXXXXXXX'          // <-- replace with your Microsoft Clarity Project ID
// ============================================================

// Contact constants
const EMAIL = 'hello.vipananstudio@gmail.com'
const PHONE_DISPLAY = '+91 63045 44517'
const PHONE_TEL = '+916304544517'

const enquiry = (plan: string, services: string) => {
  const subject = encodeURIComponent(`Enquiry — ${plan} | Vipanan Studios`)
  const body = encodeURIComponent(
    `Hi Vipanan Studios,\n\nI'm interested in the ${plan} package.\n\nWhat's included (as listed):\n${services}\n\nAbout my business:\n— Business name: \n— Industry: \n— City: \n— Instagram / website: \n\nPlease share the details and next steps.\n\nThanks,\n`
  )
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`
}

const generalEnquiry = () => {
  const subject = encodeURIComponent('Enquiry — Vipanan Studios')
  const body = encodeURIComponent(
    `Hi Vipanan Studios,\n\nI'd like to know more about working with you.\n\nAbout my business:\n— Business name: \n— Industry: \n— City: \n— Instagram / website: \n\nWhat I'm looking for:\n— \n\nThanks,\n`
  )
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`
}

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Vipanan Studios — Meaning Before Marketing.</title>
<meta name="description" content="Vipanan Studios is a creative growth studio in Hyderabad. Strategy before creativity — research, branding, content production and performance marketing.">
<meta property="og:title" content="Vipanan Studios — Meaning Before Marketing.">
<meta property="og:description" content="Creative growth studio, Hyderabad. Strategy before creativity.">
<meta property="og:type" content="website">
<link rel="icon" type="image/png" href="/static/logo_full_ink.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Archivo+Black&display=swap" rel="stylesheet">
<link href="/static/site.css" rel="stylesheet">

<!-- ═══════════ ANALYTICS — GA4 ═══════════ -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA4_MEASUREMENT_ID}');
</script>
<!-- ═══════════ ANALYTICS — Microsoft Clarity ═══════════ -->
<script>
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
</script>
<!-- ═══════════ END ANALYTICS ═══════════ -->
</head>
<body>

<header id="site-header">
  <a href="#hero-section" class="header-mark" aria-label="Vipanan Studios — top">
    <img src="/static/logo_full_ink.png" alt="Vipanan Studios" class="header-logo">
  </a>
  <nav id="site-nav" aria-label="Main">
    <a href="#studio-section">Studio</a>
    <a href="#services-section">Services</a>
    <a href="#contact-section">Contact</a>
  </nav>
  <a href="${generalEnquiry()}" class="header-cta" data-track="enquiry_header">Enquire ↗</a>
</header>

<main>

  <!-- ══ HERO ══ -->
  <section id="hero-section">
    <div class="hero-meta reveal">
      <span>Creative Growth Studio</span>
      <span>Hyderabad, IN</span>
      <span>Est. 2026</span>
    </div>
    <div class="hero-logo-wrap reveal">
      <img src="/static/logo_full_ink.png" alt="Vipanan Studios — विpanan Studios" id="hero-logo">
    </div>
    <h1 class="hero-line reveal">Meaning before marketing<span class="blink">.</span></h1>
    <div class="hero-bottom reveal">
      <p class="hero-sub">Strategy comes before creativity. Every campaign crafted with purpose. Every visual tells a story.</p>
      <a href="#studio-section" class="scroll-hint" aria-label="Scroll down">Scroll<span class="arrow">↓</span></a>
    </div>
  </section>

  <!-- ══ MARQUEE ══ -->
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      <span>Research&nbsp;·&nbsp;Branding&nbsp;·&nbsp;Content Production&nbsp;·&nbsp;Performance Marketing&nbsp;·&nbsp;</span>
      <span>Research&nbsp;·&nbsp;Branding&nbsp;·&nbsp;Content Production&nbsp;·&nbsp;Performance Marketing&nbsp;·&nbsp;</span>
    </div>
  </div>

  <!-- ══ STUDIO ══ -->
  <section id="studio-section">
    <div class="section-tag reveal"><span class="idx">01</span> Studio</div>
    <h2 class="studio-statement reveal">Hi, we're Vipanan Studios. At Vipanan, <em>strategy comes before creativity.</em></h2>
    <div class="studio-grid reveal">
      <p>We combine research, branding, content production and performance marketing to help businesses stand out in competitive markets.</p>
      <p>Every campaign is crafted with purpose, every visual tells a story, and every decision is made to support long-term growth.</p>
    </div>
    <ul class="studio-list reveal" aria-label="What we do">
      <li>Research</li>
      <li>Branding</li>
      <li>Content Production</li>
      <li>Performance Marketing</li>
    </ul>
  </section>

  <!-- ══ SERVICES ══ -->
  <section id="services-section">
    <div class="section-tag reveal"><span class="idx">02</span> Services — What we offer</div>

    <article class="plan reveal" id="plan-starter">
      <div class="plan-head">
        <span class="plan-num">/01</span>
        <h3 class="plan-name">Starter<br>Digital Marketing</h3>
      </div>
      <ul class="plan-services">
        <li>6 Premium Reels</li>
        <li>3 Creative Social Posts</li>
        <li>Professional Editing</li>
        <li>Monthly Performance Reports</li>
        <li>Content Publishing</li>
        <li>1 Content Shoot</li>
      </ul>
      <a class="plan-cta" data-track="enquiry_starter" href="${enquiry('Starter Digital Marketing', '- 6 Premium Reels\n- 3 Creative Social Posts\n- Professional Editing\n- Monthly performance reports\n- Content Publishing\n- 1 Content Shoot')}">Enquire&nbsp;↗</a>
    </article>

    <article class="plan reveal" id="plan-growth">
      <div class="plan-head">
        <span class="plan-num">/02</span>
        <h3 class="plan-name">Growth<br>Digital Marketing</h3>
      </div>
      <ul class="plan-services">
        <li>Social Media Management</li>
        <li>Premium Editing</li>
        <li>8 Premium Reels &amp; Posts</li>
        <li>Professional Models / Cast (when required)</li>
        <li>Monthly Performance Reports</li>
        <li>2 Content Shoots</li>
      </ul>
      <a class="plan-cta" data-track="enquiry_growth" href="${enquiry('Growth Digital Marketing', '- Social media management\n- Premium editing\n- 8 Premium Reels and posts\n- Professional Models/Cast (when required)\n- Monthly performance reports\n- 2 Content Shoots')}">Enquire&nbsp;↗</a>
    </article>

    <article class="plan reveal" id="plan-pro">
      <div class="plan-head">
        <span class="plan-num">/03</span>
        <h3 class="plan-name">Pro<br>Digital Marketing</h3>
      </div>
      <ul class="plan-services">
        <li>Social Media Management</li>
        <li>Premium Editing</li>
        <li>10 Premium Reels &amp; 5 Premium Social Creatives</li>
        <li>Weekly Performance Reports</li>
        <li>Professional Models / Cast Included</li>
        <li>Premium Product &amp; Food Photography</li>
        <li>2–3 Content Shoots</li>
      </ul>
      <a class="plan-cta" data-track="enquiry_pro" href="${enquiry('Pro Digital Marketing', '- Social media management\n- Premium editing\n- 10 Premium Reels & 5 Premium Social Creatives\n- Weekly performance reports\n- Professional Models/Cast Included\n- Premium Product & Food Photography\n- 2-3 Content Shoots')}">Enquire&nbsp;↗</a>
    </article>
  </section>

  <!-- ══ CONTACT ══ -->
  <section id="contact-section">
    <div class="section-tag light reveal"><span class="idx">03</span> Contact</div>
    <h2 class="contact-headline reveal">Let's build<br>something that <em>means</em> something.</h2>
    <div class="contact-links reveal">
      <a href="${generalEnquiry()}" class="contact-row" data-track="enquiry_contact" id="contact-email">
        <span class="contact-label">Email</span>
        <span class="contact-value">${EMAIL}</span>
        <span class="contact-arrow">↗</span>
      </a>
      <a href="tel:${PHONE_TEL}" class="contact-row" data-track="call_contact" id="contact-phone">
        <span class="contact-label">Call</span>
        <span class="contact-value">${PHONE_DISPLAY}</span>
        <span class="contact-arrow">↗</span>
      </a>
      <div class="contact-row static-row" id="contact-location">
        <span class="contact-label">Studio</span>
        <span class="contact-value">Hyderabad, Telangana</span>
        <span class="contact-arrow">◍</span>
      </div>
    </div>
  </section>

</main>

<footer id="site-footer">
  <img src="/static/logo_full_white.png" alt="Vipanan Studios" class="footer-logo">
  <div class="footer-meta">
    <span>© 2026 Vipanan Studios</span>
    <span>Creative Growth Studio — Hyderabad</span>
    <span>Meaning Before Marketing.</span>
  </div>
</footer>

<script src="/static/site.js" defer></script>
</body>
</html>`)
})

export default app
