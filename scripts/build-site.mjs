// Builds every HTML page of the site, in English (dist/) and Spanish (dist/es/), from:
//   scripts/site-data.mjs + scripts/site-data-es.mjs  (services, categories, reviews)
//   scripts/i18n.mjs                                  (interface text)
//   scripts/data/photos.json + scripts/captions-es.json (photos and captions)
//   scripts/blog-posts.mjs                             (blog articles in both languages)
// The build stops with an error if any Spanish text is missing.
// Blog posts dated after today (South Carolina time) are left out until their date.
// Run `python3 scripts/process-photos.py <originals>` first whenever the photo selection changes.

import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { SITE_URL, business, galleryCategories, homePhotos, services, redirects, googleReviews, facebookReels } from "./site-data.mjs";
import { businessEs, galleryCategoriesEs, homePhotosEs, servicesEs, googleReviewsEs } from "./site-data-es.mjs";
import { ui } from "./i18n.mjs";
import { blogPosts } from "./blog-posts.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(projectRoot, "dist");
const ASSET_VERSION = "37";
const PREVIEW_COUNT = 9;
const LANGS = ["en", "es"];

// ----- data -----

const photoData = JSON.parse(await readFile(path.join(projectRoot, "scripts", "data", "photos.json"), "utf8"));
const captionsEs = JSON.parse(await readFile(path.join(projectRoot, "scripts", "captions-es.json"), "utf8"));
const photosByRef = new Map();
const photosByCategory = new Map();
for (const category of photoData.categories) {
  photosByCategory.set(category.slug, category.items);
  for (const item of category.items) photosByRef.set(item.ref, item);
}
for (const [ref, item] of Object.entries(photoData.extras)) photosByRef.set(ref, item);
for (const ref of photosByRef.keys()) {
  if (!captionsEs[ref]) throw new Error(`Missing Spanish caption for photo ${ref} in scripts/captions-es.json`);
}
const uniquePhotoCount = new Set(photoData.categories.flatMap((category) => category.items.map((item) => item.src))).size;
const porcelainPair = photoData.beforeAfter?.find((pair) => pair.slug === "porcelain-pool-deck");
if (!porcelainPair) throw new Error("scripts/data/photos.json has no porcelain-pool-deck before/after pair");

const NON_TEXT_KEYS = new Set(["slug", "icon", "category", "gallery", "heroImage", "detailImage", "related", "service"]);

// Returns the Spanish version of an English content object, failing loudly on any missing text.
function localize(enValue, esValue, where) {
  if (typeof enValue === "string") {
    if (typeof esValue !== "string" || !esValue.trim()) throw new Error(`Missing Spanish text: ${where}`);
    return esValue;
  }
  if (Array.isArray(enValue)) {
    if (!Array.isArray(esValue) || esValue.length !== enValue.length) throw new Error(`Spanish list does not match English: ${where}`);
    return enValue.map((value, index) => localize(value, esValue[index], `${where}[${index}]`));
  }
  if (enValue && typeof enValue === "object") {
    const output = {};
    for (const [key, value] of Object.entries(enValue)) {
      output[key] = NON_TEXT_KEYS.has(key) || value === null ? value : localize(value, esValue?.[key], `${where}.${key}`);
    }
    return output;
  }
  return enValue;
}

const content = {
  en: {
    business,
    services,
    categories: galleryCategories,
    heroAlt: (ref) => homePhotos.heroSlides.find((slide) => slide.ref === ref).alt,
    review: (review) => review.summary,
    caption: (item) => item.caption,
  },
  es: {
    business: { ...business, tagline: businessEs.tagline },
    services: services.map((service) => localize(service, servicesEs[service.slug], `service ${service.slug}`)),
    categories: galleryCategories.map((category) => localize(category, galleryCategoriesEs[category.slug], `category ${category.slug}`)),
    heroAlt: (ref) => {
      if (!homePhotosEs[ref]) throw new Error(`Missing Spanish alt text for hero photo ${ref}`);
      return homePhotosEs[ref];
    },
    review: (review) => {
      if (!googleReviewsEs[review.name]) throw new Error(`Missing Spanish review summary for ${review.name}`);
      return googleReviewsEs[review.name];
    },
    caption: (item) => captionsEs[item.ref],
  },
};

for (const category of galleryCategories) {
  if (!photosByCategory.has(category.slug)) throw new Error(`No photos for category ${category.slug}`);
}

function photo(ref) {
  const item = photosByRef.get(ref);
  if (!item) throw new Error(`Unknown photo reference: ${ref}`);
  return item;
}

// ----- helpers -----

const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pad = (value) => String(value).padStart(2, "0");
const absolute = (sitePath) => `${SITE_URL}/${sitePath}`.replace(/\/index\.html$/, "/");

// Paths for one page. `pagePath` is relative to the language root, e.g. "services/pool-decks.html".
function pageContext(lang, pagePath) {
  const depth = pagePath.split("/").length - 1;
  const toSiteRoot = "../".repeat(depth + (lang === "es" ? 1 : 0));
  return {
    lang,
    t: ui[lang],
    c: content[lang],
    root: toSiteRoot,
    base: "../".repeat(depth),
    pagePath,
    sitePath: (lang === "es" ? "es/" : "") + pagePath,
    switchHref: toSiteRoot + (lang === "es" ? "" : "es/") + pagePath,
  };
}

function shareImage(ref) {
  const og = photoData.og[ref];
  if (og) return { url: absolute(og), type: "image/jpeg", width: 1200, height: 630 };
  const item = photo(ref);
  return { url: absolute(item.src), type: "image/webp", width: item.width, height: item.height };
}

function headTags(ctx, { title, description, imageRef, imageAlt, ogType = "website", extra = "" }) {
  const image = shareImage(imageRef);
  const url = absolute(ctx.sitePath);
  return `<meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${esc(description)}" />
    <title>${esc(title)}</title>
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${absolute(ctx.pagePath)}" />
    <link rel="alternate" hreflang="es" href="${absolute(`es/${ctx.pagePath}`)}" />
    <link rel="alternate" hreflang="x-default" href="${absolute(ctx.pagePath)}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="${esc(business.name)}" />
    <meta property="og:locale" content="${ctx.t.ogLocale}" />
    <meta property="og:locale:alternate" content="${ctx.lang === "es" ? ui.en.ogLocale : ui.es.ogLocale}" />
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
    <link rel="icon" href="${ctx.root}assets/logo.jpg" />
    <link rel="stylesheet" href="${ctx.root}styles.css?v=${ASSET_VERSION}" />
    <script>document.documentElement.classList.add("js");</script>${extra}`;
}

function serviceMenu(ctx, currentSlug = "") {
  return ctx.c.services
    .map((service) => `          <a href="${ctx.base}services/${service.slug}.html"${service.slug === currentSlug ? ' aria-current="page"' : ""}><i class="nav-icon" data-lucide="${service.icon}" aria-hidden="true"></i><span>${esc(service.title)}</span></a>`)
    .join("\n");
}

// `current` is "home", "portfolio", or "service". On the home page, section links stay on the page.
function siteHeader(ctx, { current, currentService = "" }) {
  const { t, c } = ctx;
  const page = current === "home" ? "" : `${ctx.base}index.html`;
  // Blog pages have no reviews section, so their link goes to the home page reviews.
  const reviewsHref = current === "blog" ? `${ctx.base}index.html#reviews` : "#reviews";
  const blogLink = publishedPosts.length
    ? `\n        <a href="${ctx.base}blog/index.html"${current === "blog" ? ' aria-current="page"' : ""}><i class="nav-icon" data-lucide="newspaper" aria-hidden="true"></i><span>${esc(t.nav.blog)}</span></a>`
    : "";
  const otherLang = ctx.lang === "es" ? "en" : "es";
  return `<header class="site-header" data-header>
      <a class="brand" href="${page}#home" aria-label="${esc(t.nav.home(business.name))}">
        <img class="brand-mark" src="${ctx.root}assets/logo.jpg" alt="" aria-hidden="true" />
        <span>
          <strong>${esc(business.name)}</strong>
          <small>${esc(c.business.tagline)}</small>
        </span>
      </a>

      <a class="lang-switch" href="${ctx.switchHref}" hreflang="${otherLang}" lang="${otherLang}" aria-label="${esc(t.switchAria)}"><i data-lucide="globe" aria-hidden="true"></i><span>${esc(t.switchLabel)}</span></a>

      <button class="nav-toggle" type="button" aria-label="${esc(t.nav.openMenu)}" aria-expanded="false" data-nav-toggle>
        <i data-lucide="menu"></i>
      </button>

      <nav class="main-nav" data-nav aria-label="${esc(t.nav.mainNav)}">
        <a href="${page}#about"><i class="nav-icon" data-lucide="info" aria-hidden="true"></i><span>${esc(t.nav.about)}</span></a>
        <a class="nav-services-link" href="${page}#services"><i class="nav-icon" data-lucide="blocks" aria-hidden="true"></i><span>${esc(t.nav.services)}</span></a>
        <button class="nav-services-toggle" type="button" aria-expanded="false" aria-controls="mobile-service-menu" data-services-toggle>
          <i class="nav-icon" data-lucide="blocks" aria-hidden="true"></i><span>${esc(t.nav.services)}</span><i class="nav-chevron" data-lucide="chevron-down" aria-hidden="true"></i>
        </button>
        <div class="nav-service-submenu" id="mobile-service-menu" data-services-menu hidden>
${serviceMenu(ctx, currentService)}
        </div>
        <a href="${page}#process"><i class="nav-icon" data-lucide="list-checks" aria-hidden="true"></i><span>${esc(t.nav.process)}</span></a>
        <a href="${ctx.base}portfolio.html"${current === "portfolio" ? ' aria-current="page"' : ""}><i class="nav-icon" data-lucide="images" aria-hidden="true"></i><span>${esc(t.nav.portfolio)}</span></a>${blogLink}
        <a href="${reviewsHref}"><i class="nav-icon" data-lucide="star" aria-hidden="true"></i><span>${esc(t.nav.reviews)}</span></a>
        <button class="nav-cta contact-trigger" type="button"><i class="nav-icon" data-lucide="message-circle" aria-hidden="true"></i><span>${esc(t.nav.contact)}</span></button>
      </nav>
    </header>`;
}

function photoTile(ctx, item, { featured = false } = {}) {
  const caption = esc(ctx.c.caption(item));
  const image = featured
    ? `<img src="${ctx.root}${item.src}" width="${item.width}" height="${item.height}" alt="${caption}" loading="lazy" decoding="async" />`
    : `<img src="${ctx.root}${item.thumb}" width="${item.thumbWidth}" height="${item.thumbHeight}" alt="${caption}" loading="lazy" decoding="async" />`;
  return `<li class="pf-item${featured ? " is-featured" : ""}"><button class="pf-tile" type="button" data-pf-open data-src="${ctx.root}${item.src}" data-caption="${caption}">${image}<span class="pf-tile-caption" aria-hidden="true">${caption}</span></button></li>`;
}

function reviewsSection(ctx, { variant, titleId, extraClass = "" }) {
  const { t } = ctx;
  const copy = t.reviews[variant];
  const cards = googleReviews
    .map((review) => `<article class="review-card reveal" data-review-slide><div class="stars" aria-label="${esc(t.reviews.stars)}">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>${esc(ctx.c.review(review))}</p><footer>${esc(review.name)} <span>${esc(t.reviews.summary)}</span></footer></article>`)
    .join("\n            ");
  return `<section class="reviews section-shell${extraClass}" id="reviews" aria-labelledby="${titleId}">
        <div class="review-head">
          <div>
            <p class="section-kicker reveal">${esc(t.reviews.kicker)}</p>
            <h2 class="section-title reveal" id="${titleId}">${esc(copy.title)}</h2>
            <p class="section-copy reveal">${esc(copy.copy)}</p>
          </div>
          <div class="review-actions">
            <div class="review-carousel-controls" role="group" aria-label="${esc(t.reviews.controls)}">
              <span class="review-count" data-review-count aria-live="polite">01-03 / ${pad(googleReviews.length)}</span>
              <button class="review-arrow" type="button" data-review-prev aria-label="${esc(t.reviews.prev)}" title="${esc(t.reviews.prev)}" disabled><i data-lucide="arrow-left"></i></button>
              <button class="review-arrow" type="button" data-review-next aria-label="${esc(t.reviews.next)}" title="${esc(t.reviews.next)}"><i data-lucide="arrow-right"></i></button>
            </div>
            <a class="google-btn reveal" href="${business.googleProfile}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>${esc(t.reviews.viewOnGoogle)}</a>
          </div>
        </div>
        <div class="review-viewport" data-review-viewport role="region" aria-label="${esc(t.reviews.carousel(business.name))}" tabindex="0">
          <div class="review-grid review-track" data-review-track>
            ${cards}
          </div>
        </div>
      </section>`;
}

function videosSection(ctx) {
  const { t } = ctx;
  const slides = facebookReels
    .map((id, index) => {
      const number = pad(index + 1);
      const embed = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(`https://www.facebook.com/reel/${id}/`)}&amp;show_text=false&amp;width=267`;
      return `<article class="reel-slide"><div class="reel-frame"><iframe loading="lazy" title="${esc(t.videos.reelTitle(business.name, number))}" src="${embed}" width="267" height="475" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="reel-meta"><span class="reel-index">${number}</span><a class="reel-link" href="https://www.facebook.com/reel/${id}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t.videos.openAria(number))}"><span>${esc(t.videos.open)}</span><i data-lucide="external-link"></i></a></div></article>`;
    })
    .join("\n              ");
  return `<section class="videos-section" id="videos" aria-labelledby="videos-title">
        <div class="section-shell">
          <div class="video-carousel-head">
            <div class="video-head-copy">
              <p class="section-kicker reveal">${esc(t.videos.kicker)}</p>
              <h2 class="section-title reveal" id="videos-title">${esc(t.videos.title)}</h2>
              <p class="section-copy reveal">${esc(t.videos.copy(business.name))}</p>
            </div>
            <div class="video-carousel-controls" role="group" aria-label="${esc(t.videos.controls)}">
              <span class="video-count" data-video-count aria-live="polite">01-04 / ${pad(facebookReels.length)}</span>
              <button class="video-arrow" type="button" data-video-prev aria-label="${esc(t.videos.prev)}" title="${esc(t.videos.prev)}" disabled><i data-lucide="arrow-left"></i></button>
              <button class="video-arrow" type="button" data-video-next aria-label="${esc(t.videos.next)}" title="${esc(t.videos.next)}"><i data-lucide="arrow-right"></i></button>
            </div>
          </div>
          <div class="video-viewport" data-video-viewport role="region" aria-label="${esc(t.videos.carousel(business.name))}" tabindex="0">
            <div class="video-track" data-video-track>
              ${slides}
            </div>
          </div>
        </div>
      </section>`;
}

function beforeAfterSection(ctx, { extraClass = "" } = {}) {
  const { t, root } = ctx;
  const ba = t.beforeAfter;
  const pairs = [
    { frame: "landscape", before: porcelainPair.before, after: porcelainPair.after, width: porcelainPair.width, height: porcelainPair.height },
    { frame: "landscape", before: "assets/before-after-stonework-before.jpg", after: "assets/before-after-stonework-after.jpg" },
  ];
  const articles = pairs
    .map((pair, index) => {
      const text = ba.projects[index];
      const size = pair.width ? ` width="${pair.width}" height="${pair.height}"` : "";
      return `<article class="before-after-project reveal">
            <div class="comparison-frame comparison-frame-${pair.frame}" data-comparison style="--compare-position: 50%">
              <img class="comparison-after-image" src="${root}${pair.after}"${size} alt="${esc(text.afterAlt)}" loading="lazy" />
              <div class="comparison-before-layer"><img src="${root}${pair.before}"${size} alt="${esc(text.beforeAlt)}" loading="lazy" /></div>
              <span class="comparison-label comparison-label-before">${esc(ba.before)}</span>
              <span class="comparison-label comparison-label-after">${esc(ba.after)}</span>
              <span class="comparison-divider" aria-hidden="true"><span><i data-lucide="arrow-left-right"></i></span></span>
              <input class="comparison-range" type="range" min="0" max="100" value="50" aria-label="${esc(text.range)}" data-comparison-range />
            </div>
            <div class="comparison-copy">
              <div class="comparison-title-row"><span>${pad(index + 1)}</span><h3>${esc(text.title)}</h3></div>
              <p>${esc(text.copy)}</p>
            </div>
          </article>`;
    })
    .join("\n          ");
  return `<section class="before-after-section portfolio-before-after${extraClass}" id="before-after" aria-labelledby="before-after-title">
        <div class="before-after-head">
          <div>
            <p class="section-kicker reveal">${esc(ba.kicker)}</p>
            <h2 class="section-title reveal" id="before-after-title">${esc(ba.title)}</h2>
          </div>
          <p class="section-copy reveal">${esc(ba.copy)}</p>
        </div>
        <div class="before-after-grid">
          ${articles}
        </div>
      </section>`;
}

function contactBand(ctx, variant) {
  const copy = ctx.t.contactBand[variant];
  return `<section class="contact-band" id="contact">
        <div class="contact-bg"></div>
        <div class="section-shell contact-content">
          <p class="section-kicker reveal">${esc(copy.kicker)}</p>
          <h2 class="section-title reveal">${esc(copy.title)}</h2>
          <p class="section-copy reveal">${esc(copy.copy)}</p>
          <button class="primary-btn contact-trigger reveal" type="button"><i data-lucide="message-circle"></i>${esc(ctx.t.contactBand.button(business.name))}</button>
        </div>
      </section>`;
}

function pageFooter(ctx) {
  return `<footer class="site-footer">
      <div class="footer-inner">
        <a class="brand footer-brand" href="${ctx.base}index.html#home" aria-label="${esc(ctx.t.nav.home(business.name))}">
          <img class="brand-mark" src="${ctx.root}assets/logo.jpg" alt="" aria-hidden="true" />
          <span><strong>${esc(business.name)}</strong><small>${esc(ctx.c.business.tagline)}</small></span>
        </a>
        <button class="footer-contact contact-trigger" type="button"><i data-lucide="phone"></i>${esc(business.phoneDisplay)}</button>
      </div>
    </footer>`;
}

function overlays(ctx) {
  const { t } = ctx;
  const suggestions = t.chat.suggestions.map(([label, question]) => `<button type="button" data-chat-question="${esc(question)}">${esc(label)}</button>`).join("\n          ");
  return `<button class="chat-launcher" type="button" aria-label="${esc(t.chat.launcher)}" aria-expanded="false" aria-controls="faq-chat" data-chat-toggle><i data-lucide="messages-square"></i><span>${esc(t.chat.launcher)}</span></button>

    <section class="faq-chat" id="faq-chat" aria-label="${esc(t.chat.panel)}" aria-hidden="true" data-chat-panel>
      <header class="chat-header">
        <span class="chat-avatar" aria-hidden="true"><i data-lucide="message-circle"></i></span>
        <div class="chat-heading"><strong>${esc(t.chat.title)}</strong><span><i></i>${esc(t.chat.status)}</span></div>
        <button class="chat-close" type="button" aria-label="${esc(t.chat.close)}" data-chat-close><i data-lucide="x"></i></button>
      </header>
      <div class="chat-log" role="log" aria-live="polite" aria-relevant="additions" data-chat-log>
        <article class="chat-message is-bot"><p>${esc(t.chat.greeting)}</p></article>
        <div class="chat-suggestions" data-chat-suggestions aria-label="${esc(t.chat.suggestionsAria)}">
          ${suggestions}
        </div>
      </div>
      <form class="chat-composer" data-chat-form>
        <label class="visually-hidden" for="chat-question">${esc(t.chat.inputLabel)}</label>
        <input id="chat-question" name="question" type="text" placeholder="${esc(t.chat.placeholder)}" autocomplete="off" enterkeyhint="send" maxlength="300" data-chat-input />
        <button type="submit" aria-label="${esc(t.chat.send)}"><i data-lucide="arrow-up"></i></button>
      </form>
      <div class="chat-contact-row"><span>${esc(t.chat.talk)}</span><button type="button" data-chat-contact>${esc(t.chat.contactTeam)}</button></div>
    </section>

    <div class="contact-modal" data-modal aria-hidden="true">
      <div class="modal-backdrop" data-close-modal></div>
      <section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button class="modal-close" type="button" aria-label="${esc(t.modal.close)}" data-close-modal><i data-lucide="x"></i></button>
        <p class="section-kicker">${esc(t.modal.kicker)}</p>
        <h2 id="contact-modal-title">${esc(t.modal.title(business.name))}</h2>
        <p class="modal-copy">${esc(t.modal.copy(business.name, business.phoneDisplay))}</p>
        <div class="modal-actions">
          <a href="tel:${business.phoneE164}"><i data-lucide="phone-call"></i>${esc(t.modal.call)}</a>
          <a href="sms:${business.phoneE164}"><i data-lucide="message-square"></i>${esc(t.modal.text)}</a>
          <a href="${business.whatsapp}" target="_blank" rel="noopener" data-contact-whatsapp><i data-lucide="send"></i>${esc(t.modal.whatsapp)}</a>
        </div>
      </section>
    </div>

    <div class="pf-lightbox" data-pf-lightbox role="dialog" aria-modal="true" aria-label="${esc(t.lightbox.dialog)}" hidden>
      <div class="pf-lightbox-bar">
        <p class="pf-lightbox-count" data-pf-count aria-live="polite"></p>
        <button class="pf-lightbox-close" type="button" aria-label="${esc(t.lightbox.close)}" data-pf-close><i data-lucide="x"></i></button>
      </div>
      <button class="pf-lightbox-nav is-prev" type="button" aria-label="${esc(t.lightbox.prev)}" data-pf-prev><i data-lucide="chevron-left"></i></button>
      <figure class="pf-lightbox-stage" data-pf-stage>
        <img alt="" data-pf-image />
        <figcaption data-pf-caption></figcaption>
      </figure>
      <button class="pf-lightbox-nav is-next" type="button" aria-label="${esc(t.lightbox.next)}" data-pf-next><i data-lucide="chevron-right"></i></button>
    </div>

    <script src="${ctx.root}assets/lucide.min.js"></script>
    <script src="${ctx.root}script.js?v=${ASSET_VERSION}"></script>`;
}

function htmlPage(ctx, { head, bodyClass, body }) {
  return `<!doctype html>
<html lang="${ctx.t.htmlLang}">
  <head>
    ${head}
  </head>
  <body${bodyClass ? ` class="${bodyClass}"` : ""}>
    ${body}
  </body>
</html>
`;
}


// ----- blog -----

// A post is published on its date in South Carolina. BLOG_TODAY=YYYY-MM-DD previews another day.
const TODAY = process.env.BLOG_TODAY || new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(TODAY)) throw new Error(`BLOG_TODAY must look like 2026-12-03, got "${TODAY}"`);

const postsBySlug = new Map();
for (const post of blogPosts) {
  const where = `blog post "${post.slug}" in scripts/blog-posts.mjs`;
  if (!/^[a-z0-9-]+$/.test(post.slug ?? "")) throw new Error(`Blog slugs use lowercase letters, numbers, and dashes: ${where}`);
  if (postsBySlug.has(post.slug)) throw new Error(`Duplicate ${where}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date ?? "")) throw new Error(`Date must look like 2026-12-03: ${where}`);
  if (!services.some((service) => service.slug === post.service)) throw new Error(`Unknown service "${post.service}": ${where}`);
  photo(post.image);
  for (const lang of LANGS) {
    for (const key of ["title", "description", "body"]) {
      if (typeof post[lang]?.[key] !== "string" || !post[lang][key].trim()) throw new Error(`Missing ${lang === "es" ? "Spanish" : "English"} ${key}: ${where}`);
    }
  }
  postsBySlug.set(post.slug, post);
}

// Each link in a post body: [label](estimate | service:slug | portfolio:category | blog:slug)
function checkLinkTarget(target, post) {
  if (target === "estimate") return;
  const [kind, value] = target.split(":");
  if (kind === "service" && services.some((service) => service.slug === value)) return;
  if (kind === "portfolio" && photosByCategory.has(value)) return;
  if (kind === "blog") {
    const linked = postsBySlug.get(value);
    if (!linked) throw new Error(`Blog post "${post.slug}" links to unknown post "${value}"`);
    if (linked.date > post.date) throw new Error(`Blog post "${post.slug}" links to "${value}", which is published later (${linked.date})`);
    return;
  }
  throw new Error(`Blog post "${post.slug}" has an unknown link target "${target}"`);
}

for (const post of blogPosts) {
  const shape = (lang) => {
    const body = post[lang].body;
    return {
      headings: (body.match(/^## /gm) || []).length,
      photos: [...body.matchAll(/\{\{photo (\w+)\}\}/g)].map((match) => match[1]),
      links: [...body.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]),
    };
  };
  const en = shape("en");
  const es = shape("es");
  if (JSON.stringify(en) !== JSON.stringify(es)) {
    throw new Error(`The Spanish version of blog post "${post.slug}" has different headings, photos, or links than the English one`);
  }
  en.photos.forEach(photo);
  en.links.forEach((target) => checkLinkTarget(target, post));
}

const byNewest = (a, b) => b.date.localeCompare(a.date);
const publishedPosts = blogPosts.filter((post) => post.date <= TODAY).sort(byNewest);
const scheduledPosts = blogPosts.filter((post) => post.date > TODAY).sort((a, b) => a.date.localeCompare(b.date));

function formatDate(lang, date) {
  return new Intl.DateTimeFormat(ui[lang].blog.dateLocale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

const wordCount = (body) => body.replace(/\{\{photo \w+\}\}/g, " ").replace(/\]\([^)]+\)/g, " ").split(/\s+/).filter((word) => /\p{L}/u.test(word)).length;
const readMinutes = (body) => Math.max(2, Math.round(wordCount(body) / 200));
const headingId = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function postLinkHref(ctx, target) {
  if (target === "estimate") return `${ctx.base}index.html#estimate`;
  const [kind, value] = target.split(":");
  if (kind === "service") return `${ctx.base}services/${value}.html`;
  if (kind === "portfolio") return `${ctx.base}portfolio.html#${value}`;
  return `${ctx.base}blog/${value}.html`;
}

function postInline(ctx, text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, target) => `<a href="${postLinkHref(ctx, target)}">${label}</a>`);
}

// Turns a post body (see scripts/blog-posts.mjs for the format) into HTML.
function renderPostBody(ctx, body) {
  const headings = [];
  const blocks = body.trim().split(/\n\s*\n/).map((block) => block.trim().split("\n").map((line) => line.trim()));
  const html = blocks
    .map((lines) => {
      const first = lines[0];
      if (first.startsWith("## ")) {
        const text = first.slice(3);
        let id = headingId(text);
        while (headings.some((heading) => heading.id === id)) id += "-2";
        headings.push({ id, text });
        return `<h2 id="${id}">${postInline(ctx, text)}</h2>`;
      }
      const photoMatch = first.match(/^\{\{photo (\w+)\}\}$/);
      if (photoMatch) {
        const item = photo(photoMatch[1]);
        const caption = esc(ctx.c.caption(item));
        return `<figure class="post-figure${item.height > item.width ? " is-portrait" : ""}"><img src="${ctx.root}${item.src}" width="${item.width}" height="${item.height}" alt="${caption}" loading="lazy" decoding="async" /><figcaption>${caption}</figcaption></figure>`;
      }
      if (lines.every((line) => line.startsWith("- "))) return `<ul>${lines.map((line) => `<li>${postInline(ctx, line.slice(2))}</li>`).join("")}</ul>`;
      if (lines.every((line) => /^\d+\. /.test(line))) return `<ol>${lines.map((line) => `<li>${postInline(ctx, line.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
      return `<p>${postInline(ctx, lines.join(" "))}</p>`;
    })
    .join("\n          ");
  return { html, headings };
}

function blogCard(ctx, post, { featured = false } = {}) {
  const text = post[ctx.lang];
  const item = photo(post.image);
  const service = ctx.c.services.find((entry) => entry.slug === post.service);
  const image = featured
    ? `<img src="${ctx.root}${item.src}" width="${item.width}" height="${item.height}" alt="" loading="lazy" decoding="async" />`
    : `<img src="${ctx.root}${item.thumb}" width="${item.thumbWidth}" height="${item.thumbHeight}" alt="" loading="lazy" decoding="async" />`;
  return `<article class="blog-card${featured ? " is-featured" : ""} reveal">
            <div class="blog-card-media">${image}</div>
            <div class="blog-card-body">
              <p class="blog-card-meta"><span>${esc(service.title)}</span><time datetime="${post.date}">${esc(formatDate(ctx.lang, post.date))}</time></p>
              <h3><a href="${ctx.base}blog/${post.slug}.html">${esc(text.title)}</a></h3>
              <p class="blog-card-summary">${esc(text.description)}</p>
              <span class="blog-card-link" aria-hidden="true">${esc(ctx.t.blog.read)} <i data-lucide="arrow-right"></i></span>
            </div>
          </article>`;
}

// A row of recent posts with a link to the blog, used on the home page and the service pages.
function blogHighlights(ctx, posts, { id, kicker, title, copy, extraClass = "" }) {
  if (!posts.length) return "";
  return `<section class="blog-highlights${extraClass}" id="${id}" aria-labelledby="${id}-title">
        <div class="section-shell">
          <div class="blog-highlights-head">
            <div>
              <p class="section-kicker reveal">${esc(kicker)}</p>
              <h2 class="section-title reveal" id="${id}-title">${esc(title)}</h2>
            </div>
            <div class="blog-highlights-aside">
              <p class="section-copy reveal">${esc(copy)}</p>
              <a class="pf-more-btn reveal" href="${ctx.base}blog/index.html">${esc(ctx.t.blog.homeAll)} <i data-lucide="arrow-right" aria-hidden="true"></i></a>
            </div>
          </div>
          ${posts.length === 1
            ? blogCard(ctx, posts[0], { featured: true })
            : `<div class="blog-grid${posts.length === 2 ? " has-two" : ""}">
          ${posts.map((post) => blogCard(ctx, post)).join("\n          ")}
          </div>`}
        </div>
      </section>`;
}

const jsonLd = (data) => `\n    <script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;
const publisher = { "@type": "Organization", name: business.name, url: `${SITE_URL}/`, telephone: business.phoneE164, logo: { "@type": "ImageObject", url: absolute("assets/logo.jpg") } };

function renderBlogIndex(lang) {
  const ctx = pageContext(lang, "blog/index.html");
  const { t } = ctx;
  const b = t.blog;
  const [latest, ...rest] = publishedPosts;
  const heroPhoto = photo("P07");
  const homeHref = `${ctx.base}index.html`;

  const body = `${siteHeader(ctx, { current: "blog" })}

    <main>
      <section class="service-page-hero blog-hero" style="--service-page-image: url('${ctx.root}${heroPhoto.src}')" aria-labelledby="blog-title">
        <div class="service-page-hero-inner section-shell">
          <p class="service-page-kicker reveal">${esc(b.kicker(business.name))}</p>
          <h1 class="service-page-title reveal" id="blog-title">${esc(b.title)}</h1>
          <p class="service-page-lead reveal">${esc(b.lead)}</p>
          <nav class="service-breadcrumb" aria-label="${esc(b.breadcrumb)}">
            <a href="${homeHref}">${esc(b.home)}</a><span aria-hidden="true">/</span>
            <span aria-current="page">${esc(b.blog)}</span>
          </nav>
        </div>
      </section>

      <section class="blog-list section-shell" aria-labelledby="blog-latest-title">
        <h2 class="blog-list-title" id="blog-latest-title">${esc(b.latest)}</h2>
        ${blogCard(ctx, latest, { featured: true })}
        ${rest.length ? `<div class="blog-list-head"><h2 class="blog-list-title">${esc(b.allTitle)}</h2></div>
        <div class="blog-grid${rest.length === 2 ? " has-two" : ""}">
          ${rest.map((post) => blogCard(ctx, post)).join("\n          ")}
        </div>` : ""}
      </section>

      ${contactBand(ctx, "blog")}
    </main>

    ${pageFooter(ctx)}

    ${overlays(ctx)}`;

  const ld = jsonLd({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: b.kicker(business.name),
    description: b.description,
    url: absolute(ctx.sitePath),
    inLanguage: b.dateLocale,
    publisher,
    blogPost: publishedPosts.map((post) => ({ "@type": "BlogPosting", headline: post[lang].title, url: absolute(`${lang === "es" ? "es/" : ""}blog/${post.slug}.html`), datePublished: post.date })),
  });

  return htmlPage(ctx, {
    head: headTags(ctx, { title: b.metaTitle(business.name), description: b.description, imageRef: "P03", imageAlt: b.heroAlt, extra: ld }),
    bodyClass: "blog-page",
    body,
  });
}

function renderBlogPost(lang, post) {
  const ctx = pageContext(lang, `blog/${post.slug}.html`);
  const { t, c } = ctx;
  const b = t.blog;
  const text = post[lang];
  const service = c.services.find((entry) => entry.slug === post.service);
  const cover = photo(post.image);
  const { html, headings } = renderPostBody(ctx, text.body);
  const date = formatDate(lang, post.date);
  const category = c.categories.find((entry) => entry.service === post.service);
  const photosHref = category ? `${ctx.base}portfolio.html#${category.slug}` : `${ctx.base}services/${service.slug}.html#project-photos`;
  const others = publishedPosts.filter((entry) => entry !== post);
  const related = [...others.filter((entry) => entry.service === post.service), ...others.filter((entry) => entry.service !== post.service)].slice(0, 3);
  const homeHref = `${ctx.base}index.html`;
  const toc = headings.length
    ? `<nav class="post-toc" aria-labelledby="post-toc-title">
            <p class="post-toc-title" id="post-toc-title"><i data-lucide="list" aria-hidden="true"></i>${esc(b.contents)}</p>
            <ol>
              ${headings.map((heading) => `<li><a href="#${heading.id}">${postInline(ctx, heading.text)}</a></li>`).join("\n              ")}
            </ol>
          </nav>`
    : "";

  const body = `${siteHeader(ctx, { current: "blog" })}

    <main>
      <article class="post">
        <header class="service-page-hero post-hero" style="--service-page-image: url('${ctx.root}${cover.src}')">
          <div class="service-page-hero-inner section-shell">
            <p class="service-page-kicker reveal"><a href="${ctx.base}services/${service.slug}.html">${esc(service.title)}</a></p>
            <h1 class="service-page-title post-title reveal">${esc(text.title)}</h1>
            <p class="service-page-lead reveal">${esc(text.description)}</p>
            <p class="post-meta reveal">
              <span><i data-lucide="calendar" aria-hidden="true"></i><time datetime="${post.date}">${esc(date)}</time></span>
              <span><i data-lucide="clock" aria-hidden="true"></i>${esc(b.minutes(readMinutes(text.body)))}</span>
              <span><i data-lucide="user-round" aria-hidden="true"></i>${esc(b.by(business.name))}</span>
            </p>
            <nav class="service-breadcrumb" aria-label="${esc(b.breadcrumb)}">
              <a href="${homeHref}">${esc(b.home)}</a><span aria-hidden="true">/</span>
              <a href="index.html">${esc(b.blog)}</a><span aria-hidden="true">/</span>
              <span aria-current="page">${esc(text.title)}</span>
            </nav>
          </div>
        </header>

        <div class="post-layout section-shell">
          <div class="post-body">
          ${html}
          </div>
          <aside class="post-aside">
          ${toc}
          <div class="post-cta">
            <p class="post-cta-kicker">${esc(b.asideKicker)}</p>
            <h2>${esc(b.asideTitle)}</h2>
            <p>${esc(b.asideCopy(business.phoneDisplay))}</p>
            <button class="primary-btn contact-trigger" type="button"><i data-lucide="message-circle"></i>${esc(b.asideContact)}</button>
            <ul class="post-cta-links">
              <li><a href="${ctx.base}services/${service.slug}.html">${esc(b.asideService(service.title))}<i data-lucide="arrow-up-right" aria-hidden="true"></i></a></li>
              <li><a href="${photosHref}">${esc(b.asidePhotos)}<i data-lucide="arrow-up-right" aria-hidden="true"></i></a></li>
              <li><a href="${homeHref}#estimate">${esc(b.asideEstimate)}<i data-lucide="arrow-up-right" aria-hidden="true"></i></a></li>
            </ul>
          </div>
          </aside>
        </div>
      </article>

      ${blogHighlights(ctx, related, { id: "related-posts", kicker: b.relatedKicker, title: b.relatedTitle, copy: b.homeCopy, extraClass: " post-related" })}

      ${contactBand(ctx, "blog")}
    </main>

    ${pageFooter(ctx)}

    ${overlays(ctx)}`;

  const url = absolute(ctx.sitePath);
  const shareRef = photoData.og[post.image] ? post.image : service.heroImage;
  const ld = jsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: text.title,
        description: text.description,
        image: [absolute(cover.src)],
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: b.dateLocale,
        url,
        mainEntityOfPage: url,
        articleSection: service.title,
        wordCount: wordCount(text.body),
        author: publisher,
        publisher,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: b.home, item: absolute(lang === "es" ? "es/index.html" : "index.html") },
          { "@type": "ListItem", position: 2, name: b.blog, item: absolute(`${lang === "es" ? "es/" : ""}blog/index.html`) },
          { "@type": "ListItem", position: 3, name: text.title, item: url },
        ],
      },
    ],
  });
  const extra = `
    <meta property="article:published_time" content="${post.date}" />
    <meta property="article:section" content="${esc(service.title)}" />${ld}`;

  return htmlPage(ctx, {
    head: headTags(ctx, { title: `${text.title} | ${business.name}`, description: text.description, imageRef: shareRef, imageAlt: ctx.c.caption(photo(shareRef)), ogType: "article", extra }),
    bodyClass: "blog-page blog-post-page",
    body,
  });
}

// ----- pages -----

function renderServicePage(lang, slug) {
  const ctx = pageContext(lang, `services/${slug}.html`);
  const { t, c } = ctx;
  const s = t.service;
  const service = c.services.find((item) => item.slug === slug);
  const title = esc(service.title);
  const hero = photo(service.heroImage);
  const detail = photo(service.detailImage);
  const galleryItems = service.category ? photosByCategory.get(service.category) : service.gallery.map(photo);
  const hasPortfolio = Boolean(service.category);
  const bullets = service.bullets.map((item) => `<li><i data-lucide="check" aria-hidden="true"></i><span>${esc(item)}</span></li>`).join("\n            ");
  const proofPoints = service.proofPoints.map((item) => `<span><i data-lucide="check" aria-hidden="true"></i>${esc(item)}</span>`).join("\n          ");
  const methodSteps = service.methodSteps.map((step, index) => `<article class="service-method-step reveal"><span>${pad(index + 1)}</span><h3>${esc(step.title)}</h3><p>${esc(step.body)}</p></article>`).join("\n            ");
  const planningItems = service.planningItems.map((item, index) => `<article class="service-planning-item reveal"><span>${pad(index + 1)}</span><div><h3>${esc(item.title)}</h3><p>${esc(item.body)}</p></div></article>`).join("\n            ");
  const faqs = service.faqs.map((faq) => `<details class="service-faq-item"><summary><span>${esc(faq.question)}</span><i data-lucide="plus" aria-hidden="true"></i></summary><p>${esc(faq.answer)}</p></details>`).join("\n            ");
  const relatedLinks = service.related
    .map((relatedSlug) => c.services.find((item) => item.slug === relatedSlug))
    .map((item) => `
            <a class="service-related-link" href="./${item.slug}.html">
              <span>${esc(item.title)}</span><i data-lucide="arrow-up-right" aria-hidden="true"></i>
            </a>`)
    .join("");
  const tiles = galleryItems.map((item, index) => photoTile(ctx, item, { featured: hasPortfolio && index === 0 })).join("\n            ");
  const galleryAction = hasPortfolio
    ? `<a class="pf-more-btn reveal" href="../portfolio.html#${service.category}">${esc(s.seeAll(galleryItems.length))} <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`
    : `<a class="pf-more-btn reveal" href="../portfolio.html">${esc(s.browseAll)} <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`;

  const body = `${siteHeader(ctx, { current: "service", currentService: slug })}

    <main>
      <section class="service-page-hero" style="--service-page-image: url('${ctx.root}${hero.src}')" aria-label="${title}">
        <div class="service-page-hero-inner section-shell">
          <p class="service-page-kicker reveal">${esc(s.kicker(business.name))}</p>
          <h1 class="service-page-title reveal">${title}</h1>
          <p class="service-page-lead reveal">${esc(service.lead)}</p>
          <div class="service-page-actions reveal">
            <button class="primary-btn contact-trigger" type="button"><i data-lucide="message-circle"></i>${esc(s.discuss)}</button>
            <a class="secondary-btn" href="#project-photos"><i data-lucide="images"></i>${esc(s.seePhotos)}</a>
          </div>
          <nav class="service-breadcrumb" aria-label="${esc(s.breadcrumb)}">
            <a href="../index.html">${esc(s.home)}</a><span aria-hidden="true">/</span>
            <a href="../index.html#services">${esc(s.services)}</a><span aria-hidden="true">/</span>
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
          <button class="text-link contact-trigger reveal" type="button">${esc(s.talk)}<i data-lucide="arrow-up-right" aria-hidden="true"></i></button>
        </div>
        <figure class="service-overview-image reveal">
          <img src="${ctx.root}${detail.src}" width="${detail.width}" height="${detail.height}" alt="${esc(service.detailAlt)}" loading="lazy" decoding="async" />
        </figure>
      </section>

      <section class="service-gallery" id="project-photos" aria-labelledby="service-gallery-title">
        <div class="section-shell">
          <div class="service-gallery-head">
            <div>
              <p class="section-kicker reveal">${esc(s.photosKicker)}</p>
              <h2 class="section-title reveal" id="service-gallery-title">${esc(service.galleryTitle)}</h2>
              <p class="section-copy reveal">${esc(hasPortfolio ? s.photosCopyCategory : s.photosCopySet)}</p>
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
            <p class="section-kicker reveal">${esc(s.planningKicker)}</p>
            <h2 class="section-title reveal">${esc(service.planningTitle)}</h2>
            <p class="section-copy reveal">${esc(service.planningCopy)}</p>
            <button class="text-link contact-trigger reveal" type="button">${esc(s.talkDetails)}<i data-lucide="arrow-up-right" aria-hidden="true"></i></button>
          </div>
          <div class="service-planning-list">
            ${planningItems}
          </div>
        </div>
      </section>

      <section class="service-method">
        <div class="section-shell">
          <div class="service-method-heading">
            <p class="service-page-kicker reveal">${esc(s.methodKicker)}</p>
            <h2 class="section-title reveal">${esc(s.methodTitle)}</h2>
            <p class="section-copy reveal">${esc(service.methodIntro)}</p>
          </div>
          <div class="service-method-grid">
            ${methodSteps}
          </div>
        </div>
      </section>

      <section class="service-related section-shell">
        <div class="service-related-heading">
          <p class="section-kicker reveal">${esc(s.relatedKicker)}</p>
          <h2 class="section-title reveal">${esc(s.relatedTitle)}</h2>
          <p class="section-copy reveal">${esc(service.relatedCopy)}</p>
        </div>
        <div class="service-related-links">${relatedLinks}
          <a class="service-related-link" href="../index.html#services"><span>${esc(s.viewAll)}</span><i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
        </div>
      </section>

      ${blogHighlights(ctx, publishedPosts.filter((post) => post.service === slug).slice(0, 3), { id: "service-posts", kicker: t.blog.serviceKicker, title: t.blog.serviceTitle, copy: t.blog.serviceCopy, extraClass: " service-posts" })}

      <section class="service-faq-section" aria-labelledby="service-faq-title">
        <div class="section-shell service-faq-layout">
          <div class="service-faq-heading">
            <p class="section-kicker reveal">${esc(s.faqKicker(service.title))}</p>
            <h2 class="section-title reveal" id="service-faq-title">${esc(s.faqTitle)}</h2>
            <p class="section-copy reveal">${esc(s.faqCopy)}</p>
          </div>
          <div class="service-faq-list">
            ${faqs}
          </div>
        </div>
      </section>

      ${reviewsSection(ctx, { variant: "service", titleId: "service-reviews-title", extraClass: " service-reviews" })}

      <section class="contact-band service-page-contact" id="contact">
        <div class="contact-bg"></div>
        <div class="section-shell contact-content">
          <p class="section-kicker reveal">${esc(s.contactKicker(business.name))}</p>
          <h2 class="section-title reveal">${esc(s.contactTitle)}</h2>
          <p class="section-copy reveal">${esc(s.contactCopy(business.phoneDisplay))}</p>
          <button class="primary-btn contact-trigger reveal" type="button"><i data-lucide="phone-call"></i>${esc(s.contactButton)}</button>
        </div>
      </section>
    </main>

    ${pageFooter(ctx)}

    ${overlays(ctx)}`;

  return htmlPage(ctx, {
    head: headTags(ctx, { title: s.titleSuffix(service.title, business.name), description: service.description, imageRef: service.heroImage, imageAlt: service.heroAlt }),
    bodyClass: "service-detail-page",
    body,
  });
}

function renderRedirect({ slug, to, title }) {
  const target = path.posix.normalize(`services/${to}`).replace(/#.*$/, "");
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex" />
    <title>${esc(title)} | ${esc(business.name)}</title>
    <link rel="canonical" href="${absolute(target)}" />
    <meta http-equiv="refresh" content="0; url=${to}" />
  </head>
  <body>
    <p>This page has moved. <a href="${to}">Continue to ${esc(title)}</a>.</p>
    <!-- Former page: services/${slug}.html -->
  </body>
</html>
`;
}

function renderPortfolio(lang) {
  const ctx = pageContext(lang, "portfolio.html");
  const { t, c } = ctx;
  const p = t.portfolio;
  const chips = [
    `<a class="pf-chip" href="#all" data-pf-filter="all" aria-current="true"><span>${esc(p.all)}</span><span class="pf-chip-count">${uniquePhotoCount}</span></a>`,
    ...c.categories.map((category) => `<a class="pf-chip" href="#${category.slug}" data-pf-filter="${category.slug}" aria-current="false"><span>${esc(category.chip)}</span><span class="pf-chip-count">${photosByCategory.get(category.slug).length}</span></a>`),
  ].join("\n            ");

  const groups = c.categories
    .map((category, index) => {
      const items = photosByCategory.get(category.slug);
      const tiles = items.map((item, itemIndex) => photoTile(ctx, item, { featured: itemIndex === 0 })).join("\n            ");
      const more = items.length > PREVIEW_COUNT
        ? `<div class="pf-group-more"><a class="pf-more-btn" href="#${category.slug}" data-pf-filter="${category.slug}">${esc(p.viewAll(items.length))} <i data-lucide="arrow-right" aria-hidden="true"></i></a></div>`
        : "";
      return `<section class="pf-group" id="${category.slug}" data-pf-group="${category.slug}" aria-labelledby="pf-title-${category.slug}">
          <div class="pf-group-head">
            <span class="pf-group-number" aria-hidden="true">${pad(index + 1)}</span>
            <div class="pf-group-copy">
              <h2 id="pf-title-${category.slug}">${esc(category.title)}</h2>
              <p>${esc(category.intro)}</p>
            </div>
            <div class="pf-group-meta">
              <span class="pf-group-count">${esc(p.photos(items.length))}</span>
              <a class="pf-group-link" href="services/${category.service}.html">${esc(p.aboutService)} <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
            </div>
          </div>
          <ul class="pf-grid" data-pf-collection data-pf-label="${esc(category.title)}" role="list">
            ${tiles}
          </ul>
          ${more}
        </section>`;
    })
    .join("\n\n        ");

  const heroPhoto = photo("P03");
  const body = `${siteHeader(ctx, { current: "portfolio" })}

    <main>
      <section class="service-page-hero pf-hero" style="--service-page-image: url('${ctx.root}${heroPhoto.src}')" aria-labelledby="portfolio-title">
        <div class="service-page-hero-inner section-shell">
          <p class="service-page-kicker reveal">${esc(p.kicker(business.name))}</p>
          <h1 class="service-page-title reveal" id="portfolio-title">${esc(p.title)}</h1>
          <p class="service-page-lead reveal">${esc(p.lead)}</p>
          <div class="service-page-actions reveal">
            <a class="primary-btn" href="#gallery"><i data-lucide="images"></i>${esc(p.browse)}</a>
            <button class="secondary-btn contact-trigger" type="button"><i data-lucide="message-circle"></i>${esc(p.start)}</button>
          </div>
          <dl class="pf-hero-stats reveal">
            <div><dt>${esc(p.stats[0])}</dt><dd>${uniquePhotoCount}</dd></div>
            <div><dt>${esc(p.stats[1])}</dt><dd>${c.categories.length}</dd></div>
            <div><dt>${esc(p.stats[2])}</dt><dd>5.0</dd></div>
          </dl>
        </div>
      </section>

      <div class="pf-gallery" id="gallery">
        <nav class="pf-filter" aria-label="${esc(p.filterAria)}" data-pf-filterbar>
          <div class="pf-filter-inner section-shell" data-pf-filter-scroll>
            ${chips}
          </div>
        </nav>

        <div class="pf-groups section-shell" data-pf-groups data-pf-mode="all">
        ${groups}
        </div>
      </div>

      ${beforeAfterSection(ctx)}

      ${videosSection(ctx)}

      ${reviewsSection(ctx, { variant: "portfolio", titleId: "portfolio-reviews-title", extraClass: " portfolio-reviews" })}

      ${contactBand(ctx, "portfolio")}
    </main>

    ${pageFooter(ctx)}

    ${overlays(ctx)}`;

  return htmlPage(ctx, {
    head: headTags(ctx, { title: p.metaTitle(business.name), description: p.description(uniquePhotoCount, business.name), imageRef: "P03", imageAlt: p.heroAlt }),
    bodyClass: "portfolio-page",
    body,
  });
}

function renderHome(lang) {
  const ctx = pageContext(lang, "index.html");
  const { t, c, root } = ctx;
  const h = t.home;
  const img = (ref) => `${root}${photo(ref).src}`;

  const heroSlides = homePhotos.heroSlides
    .map((slide, index) => `<div class="hero-bg${index === 0 ? " is-active" : ""}" style="background-image: url('${img(slide.ref)}')" role="img" aria-label="${esc(c.heroAlt(slide.ref))}"></div>`)
    .join("\n        ");
  const heroDots = homePhotos.heroSlides
    .map((_, index) => `<button class="hero-dot${index === 0 ? " is-active" : ""}" type="button" data-hero-dot="${index}" aria-label="${esc(h.hero.dot(index + 1))}" aria-pressed="${index === 0}"></button>`)
    .join("\n          ");
  const proofValues = ["5.0", "13", "736+"];
  const proof = proofValues.map((value, index) => `<div><strong>${value}</strong><span>${esc(h.hero.proof[index])}</span></div>`).join("\n          ");

  const offerings = Object.entries(h.about.offerings)
    .map(([slug, label]) => `<a class="reveal" href="services/${slug}.html"><i data-lucide="${services.find((service) => service.slug === slug).icon}" aria-hidden="true"></i><span>${esc(label)}</span></a>`)
    .join("\n              ");

  const tiles = c.categories
    .map((category, index) => {
      const items = photosByCategory.get(category.slug);
      const cover = items[0];
      const featured = index === 0;
      const image = featured
        ? `<img src="${root}${cover.src}" width="${cover.width}" height="${cover.height}" alt="" loading="lazy" decoding="async" />`
        : `<img src="${root}${cover.thumb}" width="${cover.thumbWidth}" height="${cover.thumbHeight}" alt="" loading="lazy" decoding="async" />`;
      return `<a class="pp-tile${featured ? " is-featured" : ""} reveal" href="portfolio.html#${category.slug}">
            ${image}
            <span class="pp-tile-body"><span class="pp-tile-count">${esc(h.portfolioPreview.count(items.length))}</span><strong>${esc(category.title)}</strong></span>
            <span class="pp-tile-arrow" aria-hidden="true"><i data-lucide="arrow-up-right"></i></span>
          </a>`;
    })
    .join("\n          ");
  const ctaThumbs = ["D61", "N38", "L37"].map((ref) => `<img src="${root}${photo(ref).thumb}" alt="" loading="lazy" decoding="async" />`).join("");
  const categoriesWord = t.numberWords[c.categories.length] ?? String(c.categories.length);

  const serviceCards = c.services
    .map((service) => {
      const cover = service.category ? photosByCategory.get(service.category)[0] : photo(service.heroImage);
      return `<article class="service-card reveal" id="service-${service.slug}" style="--service-card-image: url('${root}${cover.thumb}')">
            <i data-lucide="${service.icon}"></i>
            <h3>${esc(service.title)}</h3>
            <p>${esc(service.cardCopy)}</p>
            <a class="service-learn-link" href="services/${service.slug}.html">${esc(h.services.learn(service.title))} <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
          </article>`;
    })
    .join("\n          ");

  const e = h.estimator;
  const options = e.options.map(([value, label]) => `<option value="${value}">${esc(label)}</option>`).join("\n                    ");
  const steps = h.process.steps
    .map(([title, text], index) => `<article class="timeline-item reveal">
            <span>${pad(index + 1)}</span>
            <h3>${esc(title)}</h3>
            <p>${esc(text)}</p>
          </article>`)
    .join("\n          ");

  const body = `${siteHeader(ctx, { current: "home" })}

    <main>
      <section class="hero" id="home" aria-label="${esc(business.name)}">
        ${heroSlides}

        <div class="hero-overlay"></div>
        <div class="hero-content">
          <h1 class="hero-title reveal">${esc(business.name)}</h1>
          <p class="hero-typewriter reveal">
            <span data-typewriter data-phrases="${esc(h.hero.phrases.join("|"))}" aria-hidden="true">${esc(h.hero.phrases[0])}</span>
            <span class="typewriter-cursor" aria-hidden="true"></span>
          </p>
          <p class="hero-copy reveal">${esc(h.hero.copy)}</p>
          <div class="hero-actions reveal">
            <button class="primary-btn contact-trigger" type="button"><i data-lucide="phone-call"></i>${esc(h.hero.start)}</button>
            <a class="secondary-btn" href="portfolio.html"><i data-lucide="images"></i>${esc(h.hero.portfolio)}</a>
          </div>
        </div>

        <div class="hero-proof reveal" aria-label="${esc(h.hero.proofAria)}">
          ${proof}
        </div>
        <div class="hero-dots" role="group" aria-label="${esc(h.hero.dotsAria)}">
          ${heroDots}
        </div>
      </section>

      <section class="about-section" id="about" aria-labelledby="about-title">
        <div class="about-layout">
          <div class="about-visual" role="group" aria-label="${esc(h.about.visualAria(business.name))}">
            <figure class="about-photo about-photo-main reveal">
              <img src="${img("P05")}" alt="${esc(h.about.mainAlt)}" loading="lazy" />
            </figure>
            <figure class="about-photo about-photo-detail reveal">
              <img src="${img("L37")}" alt="${esc(h.about.detailAlt)}" loading="lazy" />
            </figure>
            <div class="about-stamp reveal">
              <img src="${root}assets/logo.jpg" alt="" aria-hidden="true" />
              <span>
                <strong>${esc(business.name)}</strong>
                <small>${esc(h.about.stamp)}</small>
              </span>
            </div>
          </div>

          <div class="about-copy">
            <p class="section-kicker reveal">${esc(h.about.kicker(business.name))}</p>
            <h2 class="section-title reveal" id="about-title">${esc(h.about.title)}</h2>
            ${h.about.paragraphs.map((text) => `<p class="section-copy reveal">${esc(text)}</p>`).join("\n            ")}

            <ul class="about-points">
              ${h.about.points.map((point) => `<li class="reveal"><i data-lucide="check" aria-hidden="true"></i><span>${esc(point)}</span></li>`).join("\n              ")}
            </ul>

            <div class="about-offerings" role="group" aria-label="${esc(h.about.offeringsAria)}">
              ${offerings}
            </div>
          </div>
        </div>
      </section>

      <section class="portfolio-preview" id="portfolio" aria-labelledby="portfolio-preview-title">
        <div class="section-shell">
          <div class="portfolio-preview-head">
            <div>
              <p class="section-kicker reveal">${esc(h.portfolioPreview.kicker)}</p>
              <h2 class="section-title reveal" id="portfolio-preview-title">${esc(h.portfolioPreview.title)}</h2>
            </div>
            <p class="section-copy reveal">${esc(h.portfolioPreview.copy(uniquePhotoCount, categoriesWord))}</p>
          </div>
          <div class="portfolio-preview-grid">
          ${tiles}
          <a class="pp-cta reveal" href="portfolio.html">
            <span class="pp-cta-thumbs" aria-hidden="true">${ctaThumbs}</span>
            <span class="pp-cta-copy">
              <span class="pp-cta-kicker">${esc(h.portfolioPreview.ctaKicker)}</span>
              <strong>${esc(h.portfolioPreview.ctaTitle(uniquePhotoCount))}</strong>
              <span class="pp-cta-link">${esc(h.portfolioPreview.ctaLink)} <i data-lucide="arrow-right" aria-hidden="true"></i></span>
            </span>
          </a>
          </div>
        </div>
      </section>

      <section class="mission-vision" id="mission-vision" aria-labelledby="mission-vision-title">
        <div class="mission-vision-layout section-shell">
          <div class="mission-vision-heading">
            <p class="section-kicker reveal">${esc(h.mission.kicker)}</p>
            <h2 class="section-title reveal" id="mission-vision-title">${esc(h.mission.title)}</h2>
            <p class="mission-vision-intro reveal">${esc(h.mission.intro)}</p>
          </div>
          <div class="mission-vision-values">
            <article class="mission-vision-value reveal">
              <p class="mission-vision-label">${esc(h.mission.missionLabel)}</p>
              <h3>${esc(h.mission.missionTitle)}</h3>
              <p>${esc(h.mission.missionBody)}</p>
            </article>
            <article class="mission-vision-value reveal">
              <p class="mission-vision-label">${esc(h.mission.visionLabel)}</p>
              <h3>${esc(h.mission.visionTitle)}</h3>
              <p>${esc(h.mission.visionBody)}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="services section-shell" id="services">
        <div class="section-heading">
          <p class="section-kicker reveal">${esc(h.services.kicker)}</p>
          <h2 class="section-title reveal">${esc(h.services.title)}</h2>
          <p class="section-copy reveal">${esc(h.services.copy)}</p>
        </div>
        <a class="estimate-section-link reveal" href="#estimate">${esc(h.services.estimateLink)} <i data-lucide="arrow-down-right" aria-hidden="true"></i></a>

        <div class="service-grid">
          ${serviceCards}
        </div>
      </section>

      <section class="estimator-section" id="estimate" aria-labelledby="estimate-title">
        <div class="section-shell">
          <div class="estimator-heading">
            <p class="section-kicker reveal">${esc(e.kicker)}</p>
            <h2 class="section-title reveal" id="estimate-title">${esc(e.title)}</h2>
            <p class="section-copy reveal">${esc(e.copy)}</p>
          </div>

          <div class="estimator-layout">
            <form class="estimator-form reveal" data-estimator>
              <div class="estimator-form-grid">
                <label class="estimate-control estimate-control-wide">
                  ${esc(e.planning)}
                  <select name="service" data-estimate-service>
                    ${options}
                  </select>
                </label>

                <fieldset class="estimate-fields" data-estimate-fields="surface">
                  <legend>${esc(e.surfaceLegend)}</legend>
                  <label class="estimate-control">
                    ${esc(e.length)}
                    <input name="surfaceLength" type="number" min="1" max="500" step="0.5" placeholder="${esc(e.example(20))}" required data-estimate-length />
                  </label>
                  <label class="estimate-control">
                    ${esc(e.width)}
                    <input name="width" type="number" min="1" max="500" step="0.5" placeholder="${esc(e.example(15))}" required data-estimate-width />
                  </label>
                </fieldset>

                <fieldset class="estimate-fields" data-estimate-fields="wall" hidden disabled>
                  <legend>${esc(e.wallLegend)}</legend>
                  <label class="estimate-control">
                    ${esc(e.wallLength)}
                    <input name="wallLength" type="number" min="1" max="500" step="0.5" placeholder="${esc(e.example(20))}" required data-estimate-wall-length />
                  </label>
                  <label class="estimate-control">
                    ${esc(e.wallHeight)}
                    <input name="wallHeight" type="number" min="0.5" max="4" step="0.5" placeholder="${esc(e.example(2))}" required data-estimate-wall-height />
                  </label>
                  <p class="estimate-field-note">${esc(e.wallNote)}</p>
                </fieldset>

                <fieldset class="estimate-fields estimate-fields-custom" data-estimate-fields="custom" hidden disabled>
                  <legend>${esc(e.customLegend)}</legend>
                  <label class="estimate-control estimate-control-wide">
                    ${esc(e.customLabel)}
                    <textarea name="details" rows="3" placeholder="${esc(e.customPlaceholder)}" data-estimate-details></textarea>
                  </label>
                  <p class="estimate-field-note">${esc(e.customNote)}</p>
                </fieldset>

                <label class="estimate-control estimate-control-wide">
                  ${esc(e.location)} <span class="estimate-optional">${esc(e.optional)}</span>
                  <input name="location" type="text" maxlength="80" placeholder="${esc(e.locationPlaceholder)}" data-estimate-location />
                </label>

                <fieldset class="estimate-checks estimate-control-wide">
                  <legend>${esc(e.checksLegend)}</legend>
                  <label><input type="checkbox" name="removal" data-estimate-removal /> ${esc(e.removal)}</label>
                  <label><input type="checkbox" name="siteWork" data-estimate-sitework /> ${esc(e.sitework)}</label>
                </fieldset>

                <button class="primary-btn estimator-submit estimate-control-wide" type="submit">
                  <i data-lucide="calculator" aria-hidden="true"></i>${esc(e.submit)}
                </button>
              </div>
            </form>

            <aside class="estimator-result reveal" data-estimate-result aria-live="polite" aria-atomic="true">
              <div class="estimate-empty" data-estimate-empty>
                <i data-lucide="ruler" aria-hidden="true"></i>
                <h3>${esc(e.emptyTitle)}</h3>
                <p>${esc(e.emptyCopy)}</p>
              </div>
              <div class="estimate-ready" data-estimate-ready hidden>
                <p class="estimate-result-kicker" data-estimate-kicker>${esc(e.resultKicker)}</p>
                <h3 data-estimate-heading>${esc(e.heading)}</h3>
                <div class="estimate-total-row" data-estimate-totals>
                  <div><span>${esc(e.lower)}</span><strong data-estimate-low></strong></div>
                  <div><span>${esc(e.upper)}</span><strong data-estimate-high></strong></div>
                </div>
                <p class="estimate-result-summary" data-estimate-summary></p>
                <p class="estimate-result-note" data-estimate-note></p>
                <button class="estimate-whatsapp contact-trigger" type="button" data-estimate-contact>
                  <i data-lucide="message-circle" aria-hidden="true"></i>${esc(e.contact)}
                </button>
              </div>
            </aside>
          </div>

          <p class="estimate-disclaimer reveal">${esc(e.disclaimer)}</p>
        </div>
      </section>

      <section class="feature-split">
        <div class="feature-image reveal">
          <img src="${img("L38")}" alt="${esc(h.feature.alt)}" loading="lazy" />
        </div>
        <div class="feature-copy section-shell">
          <p class="section-kicker reveal">${esc(h.feature.kicker)}</p>
          <h2 class="section-title reveal">${esc(h.feature.title)}</h2>
          <p class="section-copy reveal">${esc(h.feature.copy)}</p>
          <button class="text-link contact-trigger reveal" type="button">${esc(h.feature.button)}<i data-lucide="arrow-up-right"></i></button>
        </div>
      </section>

      <section class="process section-shell" id="process">
        <div class="section-heading">
          <p class="section-kicker reveal">${esc(h.process.kicker)}</p>
          <h2 class="section-title reveal">${esc(h.process.title)}</h2>
          <p class="section-copy reveal">${esc(h.process.copy)}</p>
        </div>

        <div class="timeline">
          ${steps}
        </div>
      </section>

      ${beforeAfterSection(ctx, { extraClass: " home-before-after" })}

      ${videosSection(ctx)}

      ${reviewsSection(ctx, { variant: "home", titleId: "home-reviews-title" })}

      ${blogHighlights(ctx, publishedPosts.slice(0, 3), { id: "blog", kicker: t.blog.homeKicker, title: t.blog.homeTitle, copy: t.blog.homeCopy, extraClass: " home-blog" })}

      ${contactBand(ctx, "home")}
    </main>

    ${pageFooter(ctx)}

    ${overlays(ctx)}`;

  return htmlPage(ctx, {
    head: headTags(ctx, { title: h.metaTitle(business.name), description: h.description(business.name), imageRef: homePhotos.shareImage, imageAlt: h.shareAlt(business.name) }),
    body,
  });
}

function sitemap() {
  const lastmod = new Map(publishedPosts.map((post) => [`blog/${post.slug}.html`, post.date]));
  const pages = [
    "index.html",
    "portfolio.html",
    ...services.map((service) => `services/${service.slug}.html`),
    ...(publishedPosts.length ? ["blog/index.html", ...publishedPosts.map((post) => `blog/${post.slug}.html`)] : []),
  ];
  const entries = pages
    .flatMap((page) => LANGS.map((lang) => {
      const own = absolute((lang === "es" ? "es/" : "") + page);
      return `  <url>
    <loc>${own}</loc>${lastmod.has(page) ? `\n    <lastmod>${lastmod.get(page)}</lastmod>` : ""}
    <xhtml:link rel="alternate" hreflang="en" href="${absolute(page)}" />
    <xhtml:link rel="alternate" hreflang="es" href="${absolute(`es/${page}`)}" />
  </url>`;
    }))
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

// ----- write everything -----

let pageCount = 0;
for (const lang of LANGS) {
  const languageRoot = lang === "es" ? path.join(dist, "es") : dist;
  await mkdir(path.join(languageRoot, "services"), { recursive: true });
  await writeFile(path.join(languageRoot, "index.html"), renderHome(lang));
  await writeFile(path.join(languageRoot, "portfolio.html"), renderPortfolio(lang));
  for (const service of services) {
    await writeFile(path.join(languageRoot, "services", `${service.slug}.html`), renderServicePage(lang, service.slug));
  }
  pageCount += 2 + services.length;

  // The blog folder is rebuilt from scratch so a post moved to a later date disappears until then.
  const blogDir = path.join(languageRoot, "blog");
  await rm(blogDir, { recursive: true, force: true });
  if (publishedPosts.length) {
    await mkdir(blogDir, { recursive: true });
    await writeFile(path.join(blogDir, "index.html"), renderBlogIndex(lang));
    for (const post of publishedPosts) {
      await writeFile(path.join(blogDir, `${post.slug}.html`), renderBlogPost(lang, post));
    }
    pageCount += 1 + publishedPosts.length;
  }
}
for (const redirect of redirects) {
  await writeFile(path.join(dist, "services", `${redirect.slug}.html`), renderRedirect(redirect));
}
await writeFile(path.join(dist, "sitemap.xml"), sitemap());
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Built ${pageCount} pages (English and Spanish), ${redirects.length} redirects, sitemap. Portfolio: ${uniquePhotoCount} photos.`);
const nextPost = scheduledPosts[0];
console.log(`Blog (today is ${TODAY}): ${publishedPosts.length} published, ${scheduledPosts.length} scheduled${nextPost ? `, next on ${nextPost.date}: ${nextPost.slug}` : ""}.`);
