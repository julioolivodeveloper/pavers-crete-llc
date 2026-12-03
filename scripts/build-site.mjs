// Builds the generated parts of the site from scripts/site-data.mjs and scripts/data/photos.json:
//   dist/services/*.html, dist/portfolio.html, dist/sitemap.xml, dist/robots.txt,
//   and the marked regions of dist/index.html (<!-- build:name --> ... <!-- /build:name -->).
// Run `python3 scripts/process-photos.py <originals>` first whenever the photo selection changes.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  SITE_URL,
  business,
  galleryCategories,
  homePhotos,
  services,
  redirects,
  googleReviews,
  facebookReels,
} from "./site-data.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(projectRoot, "dist");
const ASSET_VERSION = "31";
const PREVIEW_COUNT = 9;

const photoData = JSON.parse(await readFile(path.join(projectRoot, "scripts", "data", "photos.json"), "utf8"));
const photosByRef = new Map();
const photosByCategory = new Map();
for (const category of photoData.categories) {
  photosByCategory.set(category.slug, category.items);
  for (const item of category.items) photosByRef.set(item.ref, item);
}
for (const [ref, item] of Object.entries(photoData.extras)) photosByRef.set(ref, item);
const uniquePhotoCount = new Set(photoData.categories.flatMap((category) => category.items.map((item) => item.src))).size;

const serviceBySlug = new Map(services.map((service) => [service.slug, service]));
for (const category of galleryCategories) {
  if (!photosByCategory.has(category.slug)) throw new Error(`No photos for category ${category.slug}`);
}

function photo(ref) {
  const item = photosByRef.get(ref);
  if (!item) throw new Error(`Unknown photo reference: ${ref}`);
  return item;
}

const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pad = (value) => String(value).padStart(2, "0");
const numberWord = (value) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][value] ?? String(value);
const absolute = (relativePath) => `${SITE_URL}/${relativePath}`.replace(/\/index\.html$/, "/");

function shareImage(ref) {
  const og = photoData.og[ref];
  if (og) return { url: absolute(og), type: "image/jpeg", width: 1200, height: 630 };
  const item = photo(ref);
  return { url: absolute(item.src), type: "image/webp", width: item.width, height: item.height };
}

function headTags({ title, description, pagePath, imageRef, imageAlt, rel }) {
  const image = shareImage(imageRef);
  const url = absolute(pagePath);
  return `<meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${esc(description)}" />
    <title>${esc(title)}</title>
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(business.name)}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${image.url}" />
    <meta property="og:image:secure_url" content="${image.url}" />
    <meta property="og:image:type" content="${image.type}" />
    <meta property="og:image:width" content="${image.width}" />
    <meta property="og:image:height" content="${image.height}" />
    <meta property="og:image:alt" content="${esc(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${image.url}" />
    <meta name="twitter:image:alt" content="${esc(imageAlt)}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&amp;family=Manrope:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet" />
    <link rel="icon" href="${rel}assets/logo.jpg" />
    <link rel="stylesheet" href="${rel}styles.css?v=${ASSET_VERSION}" />
    <script>document.documentElement.classList.add("js");</script>`;
}

function serviceMenu({ rel, currentSlug = "", indent = "          " }) {
  return services
    .map((service) => `${indent}<a href="${rel}services/${service.slug}.html"${service.slug === currentSlug ? ' aria-current="page"' : ""}><i class="nav-icon" data-lucide="${service.icon}" aria-hidden="true"></i><span>${esc(service.title)}</span></a>`)
    .join("\n");
}

// `home` is true on index.html, where section links stay on the page.
function siteHeader({ rel, home = false, current = "", currentService = "" }) {
  const page = home ? "" : `${rel}index.html`;
  const portfolioCurrent = current === "portfolio" ? ' aria-current="page"' : "";
  return `<header class="site-header" data-header>
      <a class="brand" href="${page}#home" aria-label="${esc(business.name)} home">
        <img class="brand-mark" src="${rel}assets/logo.jpg" alt="" aria-hidden="true" />
        <span>
          <strong>${esc(business.name)}</strong>
          <small>${esc(business.tagline)}</small>
        </span>
      </a>

      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" data-nav-toggle>
        <i data-lucide="menu"></i>
      </button>

      <nav class="main-nav" data-nav aria-label="Main navigation">
        <a href="${page}#about"><i class="nav-icon" data-lucide="info" aria-hidden="true"></i><span>About</span></a>
        <a class="nav-services-link" href="${page}#services"><i class="nav-icon" data-lucide="blocks" aria-hidden="true"></i><span>Services</span></a>
        <button class="nav-services-toggle" type="button" aria-expanded="false" aria-controls="mobile-service-menu" data-services-toggle>
          <i class="nav-icon" data-lucide="blocks" aria-hidden="true"></i><span>Services</span><i class="nav-chevron" data-lucide="chevron-down" aria-hidden="true"></i>
        </button>
        <div class="nav-service-submenu" id="mobile-service-menu" data-services-menu hidden>
${serviceMenu({ rel, currentSlug: currentService })}
        </div>
        <a href="${page}#process"><i class="nav-icon" data-lucide="list-checks" aria-hidden="true"></i><span>Process</span></a>
        <a href="${rel}portfolio.html"${portfolioCurrent}><i class="nav-icon" data-lucide="images" aria-hidden="true"></i><span>Portfolio</span></a>
        <a href="${current === "portfolio" || current === "service" ? "#reviews" : `${page}#reviews`}"><i class="nav-icon" data-lucide="star" aria-hidden="true"></i><span>Reviews</span></a>
        <button class="nav-cta contact-trigger" type="button"><i class="nav-icon" data-lucide="message-circle" aria-hidden="true"></i><span>Contact</span></button>
      </nav>
    </header>`;
}

function photoTile(item, { featured = false, rel = "" } = {}) {
  const image = featured
    ? `<img src="${rel}${item.src}" width="${item.width}" height="${item.height}" alt="${esc(item.caption)}" loading="lazy" decoding="async" />`
    : `<img src="${rel}${item.thumb}" width="${item.thumbWidth}" height="${item.thumbHeight}" alt="${esc(item.caption)}" loading="lazy" decoding="async" />`;
  return `<li class="pf-item${featured ? " is-featured" : ""}"><button class="pf-tile" type="button" data-pf-open data-src="${rel}${item.src}" data-caption="${esc(item.caption)}">${image}<span class="pf-tile-caption" aria-hidden="true">${esc(item.caption)}</span></button></li>`;
}

function reviewsSection({ id = "reviews", titleId, title, copy, extraClass = "" }) {
  const cards = googleReviews
    .map((review) => `<article class="review-card reveal" data-review-slide><div class="stars" aria-label="5 star review">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>${esc(review.summary)}</p><footer>${esc(review.name)} <span>Google review summary</span></footer></article>`)
    .join("\n            ");
  return `<section class="reviews section-shell${extraClass}" id="${id}" aria-labelledby="${titleId}">
        <div class="review-head">
          <div>
            <p class="section-kicker reveal">Google Reviews</p>
            <h2 class="section-title reveal" id="${titleId}">${esc(title)}</h2>
            <p class="section-copy reveal">${esc(copy)}</p>
          </div>
          <div class="review-actions">
            <div class="review-carousel-controls" role="group" aria-label="Review carousel controls">
              <span class="review-count" data-review-count aria-live="polite">01-03 / ${pad(googleReviews.length)}</span>
              <button class="review-arrow" type="button" data-review-prev aria-label="Previous reviews" title="Previous reviews" disabled><i data-lucide="arrow-left"></i></button>
              <button class="review-arrow" type="button" data-review-next aria-label="Next reviews" title="Next reviews"><i data-lucide="arrow-right"></i></button>
            </div>
            <a class="google-btn reveal" href="${business.googleProfile}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>View on Google</a>
          </div>
        </div>
        <div class="review-viewport" data-review-viewport role="region" aria-label="${esc(business.name)} customer reviews carousel" tabindex="0">
          <div class="review-grid review-track" data-review-track>
            ${cards}
          </div>
        </div>
      </section>`;
}

function videosSection() {
  const slides = facebookReels
    .map((id, index) => {
      const number = pad(index + 1);
      const embed = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(`https://www.facebook.com/reel/${id}/`)}&amp;show_text=false&amp;width=267`;
      return `<article class="reel-slide"><div class="reel-frame"><iframe loading="lazy" title="${esc(business.name)} Facebook Reel ${number}" src="${embed}" width="267" height="475" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="reel-meta"><span class="reel-index">${number}</span><a class="reel-link" href="https://www.facebook.com/reel/${id}" target="_blank" rel="noopener noreferrer" aria-label="Open Facebook Reel ${number}"><span>Open on Facebook</span><i data-lucide="external-link"></i></a></div></article>`;
    })
    .join("\n              ");
  return `<section class="videos-section" id="videos" aria-labelledby="videos-title">
        <div class="section-shell">
          <div class="video-carousel-head">
            <div class="video-head-copy">
              <p class="section-kicker reveal">From Our Job Sites</p>
              <h2 class="section-title reveal" id="videos-title">Project videos from Facebook.</h2>
              <p class="section-copy reveal">Browse videos shared by ${esc(business.name)}. If a reel cannot be embedded, open it on Facebook.</p>
            </div>
            <div class="video-carousel-controls" role="group" aria-label="Video carousel controls">
              <span class="video-count" data-video-count aria-live="polite">01-04 / ${pad(facebookReels.length)}</span>
              <button class="video-arrow" type="button" data-video-prev aria-label="Previous videos" title="Previous videos" disabled><i data-lucide="arrow-left"></i></button>
              <button class="video-arrow" type="button" data-video-next aria-label="Next videos" title="Next videos"><i data-lucide="arrow-right"></i></button>
            </div>
          </div>
          <div class="video-viewport" data-video-viewport role="region" aria-label="${esc(business.name)} video carousel" tabindex="0">
            <div class="video-track" data-video-track>
              ${slides}
            </div>
          </div>
        </div>
      </section>`;
}

function beforeAfterSection({ extraClass = "" } = {}) {
  return `<section class="before-after-section${extraClass}" id="before-after" aria-labelledby="before-after-title">
        <div class="before-after-head">
          <div>
            <p class="section-kicker reveal">Project Transformations</p>
            <h2 class="section-title reveal" id="before-after-title">Compare the project photos.</h2>
          </div>
          <p class="section-copy reveal">Drag the divider to compare the two views in each pair. The first shows a walkway in daylight and after dark; the second follows stonework from construction to completion.</p>
        </div>
        <div class="before-after-grid">
          <article class="before-after-project reveal">
            <div class="comparison-frame comparison-frame-portrait" data-comparison style="--compare-position: 50%">
              <img class="comparison-after-image" src="assets/before-after-walkway-after.jpg" alt="Paver walkway illuminated by landscape lights at dusk" loading="lazy" />
              <div class="comparison-before-layer"><img src="assets/before-after-walkway-before.jpg" alt="Paver walkway and landscape in daylight" loading="lazy" /></div>
              <span class="comparison-label comparison-label-before">Before</span>
              <span class="comparison-label comparison-label-after">After</span>
              <span class="comparison-divider" aria-hidden="true"><span><i data-lucide="arrow-left-right"></i></span></span>
              <input class="comparison-range" type="range" min="0" max="100" value="50" aria-label="Reveal the before photo of the paver walkway by moving right; reveal the after photo by moving left" data-comparison-range />
            </div>
            <div class="comparison-copy">
              <div class="comparison-title-row"><span>01</span><h3>Paver Walkway &amp; Lighting</h3></div>
              <p>The same path is shown in daylight and with the landscape lights on after dusk.</p>
            </div>
          </article>
          <article class="before-after-project reveal">
            <div class="comparison-frame comparison-frame-landscape" data-comparison style="--compare-position: 50%">
              <img class="comparison-after-image" src="assets/before-after-stonework-after.jpg" alt="Completed residential exterior with finished entry stonework" loading="lazy" />
              <div class="comparison-before-layer"><img src="assets/before-after-stonework-before.jpg" alt="Residential stonework during construction" loading="lazy" /></div>
              <span class="comparison-label comparison-label-before">Before</span>
              <span class="comparison-label comparison-label-after">After</span>
              <span class="comparison-divider" aria-hidden="true"><span><i data-lucide="arrow-left-right"></i></span></span>
              <input class="comparison-range" type="range" min="0" max="100" value="50" aria-label="Reveal the before photo of the residential stonework by moving right; reveal the after photo by moving left" data-comparison-range />
            </div>
            <div class="comparison-copy">
              <div class="comparison-title-row"><span>02</span><h3>Residential Stonework</h3></div>
              <p>Compare the stonework during construction with the completed exterior.</p>
            </div>
          </article>
        </div>
      </section>`;
}

function contactBand({ kicker, title, copy, extraClass = "" }) {
  return `<section class="contact-band${extraClass}" id="contact">
        <div class="contact-bg"></div>
        <div class="section-shell contact-content">
          <p class="section-kicker reveal">${esc(kicker)}</p>
          <h2 class="section-title reveal">${esc(title)}</h2>
          <p class="section-copy reveal">${esc(copy)}</p>
          <button class="primary-btn contact-trigger reveal" type="button"><i data-lucide="message-circle"></i>Contact ${esc(business.name)}</button>
        </div>
      </section>`;
}

function pageFooter(rel) {
  return `<footer class="site-footer">
      <div class="footer-inner">
        <a class="brand footer-brand" href="${rel}index.html#home" aria-label="${esc(business.name)} home">
          <img class="brand-mark" src="${rel}assets/logo.jpg" alt="" aria-hidden="true" />
          <span><strong>${esc(business.name)}</strong><small>${esc(business.tagline)}</small></span>
        </a>
        <button class="footer-contact contact-trigger" type="button"><i data-lucide="phone"></i>${esc(business.phoneDisplay)}</button>
      </div>
    </footer>`;
}

function overlays(rel, inputId) {
  return `<button class="chat-launcher" type="button" aria-label="Ask a question" aria-expanded="false" aria-controls="faq-chat" data-chat-toggle><i data-lucide="messages-square"></i><span>Ask a question</span></button>

    <section class="faq-chat" id="faq-chat" aria-label="Frequently asked questions assistant" aria-hidden="true" data-chat-panel>
      <header class="chat-header">
        <span class="chat-avatar" aria-hidden="true"><i data-lucide="message-circle"></i></span>
        <div class="chat-heading"><strong>Project Questions</strong><span><i></i>Quick answers</span></div>
        <button class="chat-close" type="button" aria-label="Close assistant" data-chat-close><i data-lucide="x"></i></button>
      </header>
      <div class="chat-log" role="log" aria-live="polite" aria-relevant="additions" data-chat-log>
        <article class="chat-message is-bot"><p>Hi! Ask about services, estimates, timing, or service areas. For details about your property, I can connect you with the team.</p></article>
        <div class="chat-suggestions" data-chat-suggestions aria-label="Popular questions">
          <button type="button" data-chat-question="What services do you offer?">Services</button>
          <button type="button" data-chat-question="How can I get an estimate?">Estimates</button>
          <button type="button" data-chat-question="How long does a project take?">Timing</button>
          <button type="button" data-chat-question="What areas do you serve?">Service area</button>
        </div>
      </div>
      <form class="chat-composer" data-chat-form>
        <label class="visually-hidden" for="${inputId}">Ask a question</label>
        <input id="${inputId}" name="question" type="text" placeholder="Type your question..." autocomplete="off" data-chat-input />
        <button type="submit" aria-label="Send question"><i data-lucide="arrow-up"></i></button>
      </form>
      <div class="chat-contact-row"><span>Rather talk with someone?</span><button type="button" data-chat-contact>Contact the team</button></div>
    </section>

    <div class="contact-modal" data-modal aria-hidden="true">
      <div class="modal-backdrop" data-close-modal></div>
      <section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button class="modal-close" type="button" aria-label="Close contact options" data-close-modal><i data-lucide="x"></i></button>
        <p class="section-kicker">Contact Options</p>
        <h2 id="contact-modal-title">Reach ${esc(business.name)}</h2>
        <p class="modal-copy">No form to fill out. Choose call, text, or WhatsApp and tell the team what you are planning. Reach ${esc(business.name)} at ${esc(business.phoneDisplay)}.</p>
        <div class="modal-actions">
          <a href="tel:${business.phoneE164}"><i data-lucide="phone-call"></i>Call</a>
          <a href="sms:${business.phoneE164}"><i data-lucide="message-square"></i>Text</a>
          <a href="${business.whatsapp}" target="_blank" rel="noopener" data-contact-whatsapp><i data-lucide="send"></i>WhatsApp</a>
        </div>
      </section>
    </div>

${lightboxMarkup()}

    <script src="${rel}assets/lucide.min.js"></script>
    <script src="${rel}script.js?v=${ASSET_VERSION}"></script>`;
}

function lightboxMarkup() {
  return `    <div class="pf-lightbox" data-pf-lightbox role="dialog" aria-modal="true" aria-label="Project photo viewer" hidden>
      <div class="pf-lightbox-bar">
        <p class="pf-lightbox-count" data-pf-count aria-live="polite"></p>
        <button class="pf-lightbox-close" type="button" aria-label="Close photo viewer" data-pf-close><i data-lucide="x"></i></button>
      </div>
      <button class="pf-lightbox-nav is-prev" type="button" aria-label="Previous photo" data-pf-prev><i data-lucide="chevron-left"></i></button>
      <figure class="pf-lightbox-stage" data-pf-stage>
        <img alt="" data-pf-image />
        <figcaption data-pf-caption></figcaption>
      </figure>
      <button class="pf-lightbox-nav is-next" type="button" aria-label="Next photo" data-pf-next><i data-lucide="chevron-right"></i></button>
    </div>`;
}

function renderServicePage(service) {
  const rel = "../";
  const title = esc(service.title);
  const hero = photo(service.heroImage);
  const detail = photo(service.detailImage);
  const galleryItems = service.category ? photosByCategory.get(service.category) : service.gallery.map(photo);
  const galleryCount = galleryItems.length;
  const hasPortfolio = Boolean(service.category);
  const bullets = service.bullets.map((item) => `<li><i data-lucide="check" aria-hidden="true"></i><span>${esc(item)}</span></li>`).join("\n            ");
  const proofPoints = service.proofPoints.map((item) => `<span><i data-lucide="check" aria-hidden="true"></i>${esc(item)}</span>`).join("\n          ");
  const methodSteps = service.methodSteps.map((step, index) => `<article class="service-method-step reveal"><span>${pad(index + 1)}</span><h3>${esc(step.title)}</h3><p>${esc(step.body)}</p></article>`).join("\n            ");
  const planningItems = service.planningItems.map((item, index) => `<article class="service-planning-item reveal"><span>${pad(index + 1)}</span><div><h3>${esc(item.title)}</h3><p>${esc(item.body)}</p></div></article>`).join("\n            ");
  const faqs = service.faqs.map((faq) => `<details class="service-faq-item"><summary><span>${esc(faq.question)}</span><i data-lucide="plus" aria-hidden="true"></i></summary><p>${esc(faq.answer)}</p></details>`).join("\n            ");
  const relatedLinks = service.related
    .map((slug) => serviceBySlug.get(slug))
    .map((item) => `
            <a class="service-related-link" href="./${item.slug}.html">
              <span>${esc(item.title)}</span><i data-lucide="arrow-up-right" aria-hidden="true"></i>
            </a>`)
    .join("");
  const tiles = galleryItems.map((item, index) => photoTile(item, { featured: hasPortfolio && index === 0, rel })).join("\n            ");
  const galleryAction = hasPortfolio
    ? `<a class="pf-more-btn reveal" href="../portfolio.html#${service.category}">See all ${galleryCount} photos in the portfolio <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`
    : `<a class="pf-more-btn reveal" href="../portfolio.html">Browse the full portfolio <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`;

  return `<!doctype html>
<html lang="en">
  <head>
    ${headTags({ title: `${service.title} | ${business.name}`, description: service.description, pagePath: `services/${service.slug}.html`, imageRef: service.heroImage, imageAlt: service.heroAlt, rel })}
  </head>
  <body class="service-detail-page">
    ${siteHeader({ rel, current: "service", currentService: service.slug })}

    <main>
      <section class="service-page-hero" style="--service-page-image: url('../${hero.src}')" aria-label="${title}">
        <div class="service-page-hero-inner section-shell">
          <p class="service-page-kicker reveal">${esc(business.name)} Services</p>
          <h1 class="service-page-title reveal">${title}</h1>
          <p class="service-page-lead reveal">${esc(service.lead)}</p>
          <div class="service-page-actions reveal">
            <button class="primary-btn contact-trigger" type="button"><i data-lucide="message-circle"></i>Discuss Your Project</button>
            <a class="secondary-btn" href="#project-photos"><i data-lucide="images"></i>See Project Photos</a>
          </div>
          <nav class="service-breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html">Home</a><span aria-hidden="true">/</span>
            <a href="../index.html#services">Services</a><span aria-hidden="true">/</span>
            <span aria-current="page">${title}</span>
          </nav>
        </div>
      </section>

      <div class="service-proof-strip">
        <div class="section-shell service-proof-list">
          ${proofPoints}
        </div>
      </div>

      <section class="service-overview section-shell">
        <div class="service-overview-copy">
          <p class="section-kicker reveal">${title}</p>
          <h2 class="section-title reveal">${esc(service.overviewTitle)}</h2>
          <p class="section-copy reveal">${esc(service.overview)}</p>
          <ul class="service-feature-list">${bullets}</ul>
          <button class="text-link contact-trigger reveal" type="button">Talk through your project<i data-lucide="arrow-up-right" aria-hidden="true"></i></button>
        </div>
        <figure class="service-overview-image reveal">
          <img src="../${detail.src}" width="${detail.width}" height="${detail.height}" alt="${esc(service.detailAlt)}" loading="lazy" decoding="async" />
        </figure>
      </section>

      <section class="service-gallery" id="project-photos" aria-labelledby="service-gallery-title">
        <div class="section-shell">
          <div class="service-gallery-head">
            <div>
              <p class="section-kicker reveal">Project Photos</p>
              <h2 class="section-title reveal" id="service-gallery-title">${esc(service.galleryTitle)}</h2>
              <p class="section-copy reveal">Select a photo to see it larger and browse the rest of this ${hasPortfolio ? "category" : "set"}.</p>
            </div>
            ${galleryAction}
          </div>
          <ul class="pf-grid service-gallery-grid${hasPortfolio ? "" : " is-compact"}" data-pf-collection data-pf-label="${title}" role="list">
            ${tiles}
          </ul>
        </div>
      </section>

      <section class="service-planning">
        <div class="section-shell service-planning-layout">
          <div class="service-planning-intro">
            <p class="section-kicker reveal">A Few Things to Think Through</p>
            <h2 class="section-title reveal">${esc(service.planningTitle)}</h2>
            <p class="section-copy reveal">${esc(service.planningCopy)}</p>
            <button class="text-link contact-trigger reveal" type="button">Talk through the details<i data-lucide="arrow-up-right" aria-hidden="true"></i></button>
          </div>
          <div class="service-planning-list">
            ${planningItems}
          </div>
        </div>
      </section>

      <section class="service-method">
        <div class="section-shell">
          <div class="service-method-heading">
            <p class="service-page-kicker reveal">How the Work Comes Together</p>
            <h2 class="section-title reveal">The steps for this project.</h2>
            <p class="section-copy reveal">${esc(service.methodIntro)}</p>
          </div>
          <div class="service-method-grid">
            ${methodSteps}
          </div>
        </div>
      </section>

      <section class="service-related section-shell">
        <div class="service-related-heading">
          <p class="section-kicker reveal">Related Services</p>
          <h2 class="section-title reveal">Other work to consider</h2>
          <p class="section-copy reveal">${esc(service.relatedCopy)}</p>
        </div>
        <div class="service-related-links">${relatedLinks}
          <a class="service-related-link" href="../index.html#services"><span>View all services</span><i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
        </div>
      </section>

      <section class="service-faq-section" aria-labelledby="service-faq-title">
        <div class="section-shell service-faq-layout">
          <div class="service-faq-heading">
            <p class="section-kicker reveal">Questions About ${title}</p>
            <h2 class="section-title reveal" id="service-faq-title">A few useful things to know.</h2>
            <p class="section-copy reveal">Every property is different. These answers can help you prepare for a conversation about the site and the work.</p>
          </div>
          <div class="service-faq-list">
            ${faqs}
          </div>
        </div>
      </section>

      ${reviewsSection({ titleId: "service-reviews-title", title: "What customers say about the work.", copy: "These are summaries of customer reviews, not direct quotes. Read the original reviews on Google.", extraClass: " service-reviews" })}

      <section class="contact-band service-page-contact" id="contact">
        <div class="contact-bg"></div>
        <div class="section-shell contact-content">
          <p class="section-kicker reveal">Contact ${esc(business.name)}</p>
          <h2 class="section-title reveal">Let's talk about your project.</h2>
          <p class="section-copy reveal">No form to fill out. Call, text, or send a WhatsApp message to ${esc(business.phoneDisplay)}. Tell the team what you are planning and where the project is located.</p>
          <button class="primary-btn contact-trigger reveal" type="button"><i data-lucide="phone-call"></i>Contact the Team</button>
        </div>
      </section>
    </main>

    ${pageFooter(rel)}

    ${overlays(rel, "chat-question")}
  </body>
</html>
`;
}

function renderRedirect({ slug, to, title }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex" />
    <title>${esc(title)} | ${esc(business.name)}</title>
    <link rel="canonical" href="${absolute(path.posix.normalize(`services/${to}`).replace(/#.*$/, ""))}" />
    <meta http-equiv="refresh" content="0; url=${to}" />
  </head>
  <body>
    <p>This page has moved. <a href="${to}">Continue to ${esc(title)}</a>.</p>
    <!-- Former page: services/${slug}.html -->
  </body>
</html>
`;
}

function renderPortfolio() {
  const rel = "";
  const filterChips = [
    `<a class="pf-chip" href="#all" data-pf-filter="all" aria-current="true"><span>All</span><span class="pf-chip-count">${uniquePhotoCount}</span></a>`,
    ...galleryCategories.map((category) => `<a class="pf-chip" href="#${category.slug}" data-pf-filter="${category.slug}" aria-current="false"><span>${esc(category.chip)}</span><span class="pf-chip-count">${photosByCategory.get(category.slug).length}</span></a>`),
  ].join("\n            ");

  const groups = galleryCategories
    .map((category, index) => {
      const items = photosByCategory.get(category.slug);
      const service = serviceBySlug.get(category.service);
      const tiles = items.map((item, itemIndex) => photoTile(item, { featured: itemIndex === 0 })).join("\n            ");
      const more = items.length > PREVIEW_COUNT
        ? `<div class="pf-group-more"><a class="pf-more-btn" href="#${category.slug}" data-pf-filter="${category.slug}">View all ${items.length} photos <i data-lucide="arrow-right" aria-hidden="true"></i></a></div>`
        : "";
      return `<section class="pf-group" id="${category.slug}" data-pf-group="${category.slug}" aria-labelledby="pf-title-${category.slug}">
          <div class="pf-group-head">
            <span class="pf-group-number" aria-hidden="true">${pad(index + 1)}</span>
            <div class="pf-group-copy">
              <h2 id="pf-title-${category.slug}">${esc(category.title)}</h2>
              <p>${esc(category.intro)}</p>
            </div>
            <div class="pf-group-meta">
              <span class="pf-group-count">${items.length} photos</span>
              <a class="pf-group-link" href="services/${service.slug}.html">About this service <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
            </div>
          </div>
          <ul class="pf-grid" data-pf-collection data-pf-label="${esc(category.title)}" role="list">
            ${tiles}
          </ul>
          ${more}
        </section>`;
    })
    .join("\n\n        ");

  const description = `Browse ${uniquePhotoCount} project photos from ${business.name}, organized by service: paver patios and walkways, pool decks, natural stone, porcelain pavers, retaining walls, fire pits and outdoor kitchens, and outdoor lighting.`;
  const heroPhoto = photo("P03");

  return `<!doctype html>
<html lang="en">
  <head>
    ${headTags({ title: `Project Portfolio | ${business.name}`, description, pagePath: "portfolio.html", imageRef: "P03", imageAlt: "Paver patio with a gas fire pit, pergola, and outdoor kitchen", rel })}
  </head>
  <body class="portfolio-page">
    ${siteHeader({ rel, current: "portfolio" })}

    <main>
      <section class="service-page-hero pf-hero" style="--service-page-image: url('${heroPhoto.src}')" aria-labelledby="portfolio-title">
        <div class="service-page-hero-inner section-shell">
          <p class="service-page-kicker reveal">${esc(business.name)} Portfolio</p>
          <h1 class="service-page-title reveal" id="portfolio-title">Our work, organized by service.</h1>
          <p class="service-page-lead reveal">Patios, pool decks, stone, walls, fire features, and lighting from finished projects. Pick a category to see every photo of that kind of work, then select any photo to view it full size.</p>
          <div class="service-page-actions reveal">
            <a class="primary-btn" href="#gallery"><i data-lucide="images"></i>Browse the Gallery</a>
            <button class="secondary-btn contact-trigger" type="button"><i data-lucide="message-circle"></i>Start a Project</button>
          </div>
          <dl class="pf-hero-stats reveal">
            <div><dt>Project photos</dt><dd>${uniquePhotoCount}</dd></div>
            <div><dt>Service categories</dt><dd>${galleryCategories.length}</dd></div>
            <div><dt>Google rating</dt><dd>5.0</dd></div>
          </dl>
        </div>
      </section>

      <div class="pf-gallery" id="gallery">
        <nav class="pf-filter" aria-label="Filter photos by service" data-pf-filterbar>
          <div class="pf-filter-inner section-shell" data-pf-filter-scroll>
            ${filterChips}
          </div>
        </nav>

        <div class="pf-groups section-shell" data-pf-groups data-pf-mode="all">
        ${groups}
        </div>
      </div>

      ${beforeAfterSection({ extraClass: " portfolio-before-after" })}

      ${videosSection()}

      ${reviewsSection({ titleId: "portfolio-reviews-title", title: "What customers mention in their Google reviews.", copy: "These cards are short summaries, not word-for-word quotes. Read each review as originally posted on Google.", extraClass: " portfolio-reviews" })}

      ${contactBand({ kicker: "Contact", title: "Have a project in mind?", copy: "Tell us what you are considering and where the project is located. Choose a call, text, or WhatsApp message to reach the team." })}
    </main>

    ${pageFooter(rel)}

    ${overlays(rel, "portfolio-chat-question")}
  </body>
</html>
`;
}

// ----- index.html regions -----

function homeRegions() {
  const heroSlides = homePhotos.heroSlides
    .map((slide, index) => `<div class="hero-bg${index === 0 ? " is-active" : ""}" style="background-image: url('${photo(slide.ref).src}')" role="img" aria-label="${esc(slide.alt)}"></div>`)
    .join("\n        ");
  const heroDots = homePhotos.heroSlides
    .map((_, index) => `<button class="hero-dot${index === 0 ? " is-active" : ""}" type="button" data-hero-dot="${index}" aria-label="Show project image ${index + 1}" aria-pressed="${index === 0}"></button>`)
    .join("\n          ");

  const serviceCards = services
    .map((service) => {
      const cover = service.category ? photosByCategory.get(service.category)[0] : photo(service.heroImage);
      return `<article class="service-card reveal" id="service-${service.slug}" style="--service-card-image: url('${cover.thumb}')">
            <i data-lucide="${service.icon}"></i>
            <h3>${esc(service.title)}</h3>
            <p>${esc(service.cardCopy)}</p>
            <a class="service-learn-link" href="services/${service.slug}.html">Explore ${esc(service.title)} <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
          </article>`;
    })
    .join("\n          ");

  const tiles = galleryCategories
    .map((category, index) => {
      const items = photosByCategory.get(category.slug);
      const cover = items[0];
      const featured = index === 0;
      const image = featured
        ? `<img src="${cover.src}" width="${cover.width}" height="${cover.height}" alt="" loading="lazy" decoding="async" />`
        : `<img src="${cover.thumb}" width="${cover.thumbWidth}" height="${cover.thumbHeight}" alt="" loading="lazy" decoding="async" />`;
      return `<a class="pp-tile${featured ? " is-featured" : ""} reveal" href="portfolio.html#${category.slug}">
            ${image}
            <span class="pp-tile-body"><span class="pp-tile-count">${items.length} photos</span><strong>${esc(category.title)}</strong></span>
            <span class="pp-tile-arrow" aria-hidden="true"><i data-lucide="arrow-up-right"></i></span>
          </a>`;
    })
    .join("\n          ");
  const ctaThumbs = ["D61", "N38", "L37"].map((ref) => `<img src="${photo(ref).thumb}" alt="" loading="lazy" decoding="async" />`).join("");
  const portfolioPreview = `<section class="portfolio-preview" id="portfolio" aria-labelledby="portfolio-preview-title">
        <div class="section-shell">
          <div class="portfolio-preview-head">
            <div>
              <p class="section-kicker reveal">Portfolio</p>
              <h2 class="section-title reveal" id="portfolio-preview-title">Browse the work by service.</h2>
            </div>
            <p class="section-copy reveal">${uniquePhotoCount} photos from finished projects, organized into ${numberWord(galleryCategories.length)} categories. Choose one to see every photo of that kind of work.</p>
          </div>
          <div class="portfolio-preview-grid">
          ${tiles}
          <a class="pp-cta reveal" href="portfolio.html">
            <span class="pp-cta-thumbs" aria-hidden="true">${ctaThumbs}</span>
            <span class="pp-cta-copy">
              <span class="pp-cta-kicker">Full portfolio</span>
              <strong>See all ${uniquePhotoCount} project photos</strong>
              <span class="pp-cta-link">Open the portfolio <i data-lucide="arrow-right" aria-hidden="true"></i></span>
            </span>
          </a>
          </div>
        </div>
      </section>`;

  const description = `${business.name} builds paver patios and walkways, pool decks, natural stone and porcelain surfaces, retaining walls, fire pits, outdoor kitchens, lighting, and concrete. Browse project photos and contact the team.`;
  const meta = headTags({
    title: `${business.name} | Paver Patios, Pool Decks & Outdoor Living`,
    description,
    pagePath: "index.html",
    imageRef: homePhotos.shareImage,
    imageAlt: "Pool deck and spa at sunset by Pavers' Crete LLC",
    rel: "",
  });

  return {
    meta,
    header: siteHeader({ rel: "", home: true }),
    "hero-slides": heroSlides,
    "hero-dots": heroDots,
    "service-cards": serviceCards,
    "portfolio-preview": portfolioPreview,
  };
}

function replaceRegions(html, regions) {
  let output = html;
  for (const [name, content] of Object.entries(regions)) {
    const pattern = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(<!-- /build:${name} -->)`);
    if (!pattern.test(output)) throw new Error(`index.html is missing the build:${name} markers`);
    output = output.replace(pattern, (_, start, end) => `${start}\n    ${content}\n    ${end}`);
  }
  // Single photos placed by hand in index.html: <img src="..." data-photo="REF" ...>
  output = output.replace(/(<img\b[^>]*?\bsrc=")[^"]*("[^>]*?\bdata-photo="([A-Z]\d+)")/g, (_, before, after, ref) => `${before}${photo(ref).src}${after}`);
  return output;
}

function sitemap() {
  const pages = ["index.html", "portfolio.html", ...services.map((service) => `services/${service.slug}.html`)];
  const entries = pages.map((page) => `  <url><loc>${absolute(page)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

// ----- write everything -----

await mkdir(path.join(dist, "services"), { recursive: true });
for (const service of services) {
  await writeFile(path.join(dist, "services", `${service.slug}.html`), renderServicePage(service));
}
for (const redirect of redirects) {
  await writeFile(path.join(dist, "services", `${redirect.slug}.html`), renderRedirect(redirect));
}
await writeFile(path.join(dist, "portfolio.html"), renderPortfolio());

const indexPath = path.join(dist, "index.html");
await writeFile(indexPath, replaceRegions(await readFile(indexPath, "utf8"), homeRegions()));

await writeFile(path.join(dist, "sitemap.xml"), sitemap());
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Built ${services.length} service pages, ${redirects.length} redirects, portfolio (${uniquePhotoCount} photos), index regions, sitemap.`);
