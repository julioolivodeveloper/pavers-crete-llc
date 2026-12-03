const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const serviceMenuToggles = Array.from(document.querySelectorAll("[data-services-toggle]"));
const heroSlides = Array.from(document.querySelectorAll(".hero-bg"));
const heroDots = Array.from(document.querySelectorAll("[data-hero-dot]"));
const videoViewport = document.querySelector("[data-video-viewport]");
const videoTrack = document.querySelector("[data-video-track]");
const videoSlides = Array.from(document.querySelectorAll(".reel-slide"));
const videoPrev = document.querySelector("[data-video-prev]");
const videoNext = document.querySelector("[data-video-next]");
const videoCount = document.querySelector("[data-video-count]");
const reviewViewport = document.querySelector("[data-review-viewport]");
const reviewTrack = document.querySelector("[data-review-track]");
const reviewSlides = Array.from(document.querySelectorAll("[data-review-slide]"));
const reviewPrev = document.querySelector("[data-review-prev]");
const reviewNext = document.querySelector("[data-review-next]");
const reviewCount = document.querySelector("[data-review-count]");
const comparisonSliders = Array.from(document.querySelectorAll("[data-comparison]"));
const typewriter = document.querySelector("[data-typewriter]");
const contactModal = document.querySelector("[data-modal]");
const contactWhatsAppLink = document.querySelector("[data-contact-whatsapp]");
const closeModalButtons = Array.from(document.querySelectorAll("[data-close-modal]"));
const contactTriggers = Array.from(document.querySelectorAll(".contact-trigger"));
const chatToggle = document.querySelector("[data-chat-toggle]");
const chatPanel = document.querySelector("[data-chat-panel]");
const chatClose = document.querySelector("[data-chat-close]");
const chatLog = document.querySelector("[data-chat-log]");
const chatSuggestions = document.querySelector("[data-chat-suggestions]");
const chatForm = document.querySelector("[data-chat-form]");
const chatInput = document.querySelector("[data-chat-input]");
const estimatorForm = document.querySelector("[data-estimator]");
const estimateService = document.querySelector("[data-estimate-service]");
const estimateFieldGroups = Array.from(document.querySelectorAll("[data-estimate-fields]"));
const estimateEmpty = document.querySelector("[data-estimate-empty]");
const estimateReady = document.querySelector("[data-estimate-ready]");
const estimateTotals = document.querySelector("[data-estimate-totals]");
const estimateLow = document.querySelector("[data-estimate-low]");
const estimateHigh = document.querySelector("[data-estimate-high]");
const estimateSummary = document.querySelector("[data-estimate-summary]");
const estimateNote = document.querySelector("[data-estimate-note]");
const estimateHeading = document.querySelector("[data-estimate-heading]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let currentSlide = 0;
let lastFocusedElement = null;
let slideTimer;

if (window.lucide) {
  window.lucide.createIcons();
}

const onScroll = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 20);
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (heroSlides.length > 1 && !prefersReducedMotion) {
  startHeroSlideshow();
}

function showHeroSlide(index) {
  if (!heroSlides.length) return;
  heroSlides[currentSlide].classList.remove("is-active");
  currentSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides[currentSlide].classList.add("is-active");
  heroDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === currentSlide;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

function startHeroSlideshow() {
  window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => showHeroSlide(currentSlide + 1), 5600);
}

function updateVideoCarousel() {
  if (!videoViewport || !videoTrack || !videoSlides.length) return;

  const gap = Number.parseFloat(window.getComputedStyle(videoTrack).columnGap) || 0;
  const step = videoSlides[0].getBoundingClientRect().width + gap;
  if (!step) return;

  const index = Math.max(0, Math.min(videoSlides.length - 1, Math.round(videoViewport.scrollLeft / step)));
  const visibleCount = Math.max(1, Math.floor((videoViewport.clientWidth + gap) / step));
  const lastVisible = Math.min(videoSlides.length, index + visibleCount);
  const formatIndex = (value) => String(value).padStart(2, "0");

  if (videoCount) {
    videoCount.textContent = `${formatIndex(index + 1)}-${formatIndex(lastVisible)} / ${formatIndex(videoSlides.length)}`;
  }
  if (videoPrev) videoPrev.disabled = videoViewport.scrollLeft <= 2;
  if (videoNext) {
    videoNext.disabled = videoViewport.scrollLeft + videoViewport.clientWidth >= videoViewport.scrollWidth - 2;
  }
}

function scrollVideoCarousel(direction) {
  if (!videoViewport || !videoTrack || !videoSlides.length) return;

  const gap = Number.parseFloat(window.getComputedStyle(videoTrack).columnGap) || 0;
  const step = videoSlides[0].getBoundingClientRect().width + gap;
  const visibleCount = Math.max(1, Math.floor((videoViewport.clientWidth + gap) / step));
  const advanceCount = Math.max(1, visibleCount - 1);

  videoViewport.scrollBy({
    left: direction * step * advanceCount,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

if (videoViewport && videoTrack && videoSlides.length) {
  let videoScrollFrame = 0;
  videoViewport.addEventListener(
    "scroll",
    () => {
      if (videoScrollFrame) return;
      videoScrollFrame = window.requestAnimationFrame(() => {
        videoScrollFrame = 0;
        updateVideoCarousel();
      });
    },
    { passive: true }
  );
  window.addEventListener("resize", updateVideoCarousel);
  if (videoPrev) videoPrev.addEventListener("click", () => scrollVideoCarousel(-1));
  if (videoNext) videoNext.addEventListener("click", () => scrollVideoCarousel(1));
  videoViewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollVideoCarousel(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  updateVideoCarousel();
}

function updateReviewCarousel() {
  if (!reviewViewport || !reviewTrack || !reviewSlides.length) return;

  const gap = Number.parseFloat(window.getComputedStyle(reviewTrack).columnGap) || 0;
  const step = reviewSlides[0].getBoundingClientRect().width + gap;
  if (!step) return;

  const index = Math.max(0, Math.min(reviewSlides.length - 1, Math.round(reviewViewport.scrollLeft / step)));
  const visibleCount = Math.max(1, Math.floor((reviewViewport.clientWidth + gap) / step));
  const lastVisible = Math.min(reviewSlides.length, index + visibleCount);
  const formatIndex = (value) => String(value).padStart(2, "0");

  if (reviewCount) {
    reviewCount.textContent = `${formatIndex(index + 1)}-${formatIndex(lastVisible)} / ${formatIndex(reviewSlides.length)}`;
  }
  if (reviewPrev) reviewPrev.disabled = reviewViewport.scrollLeft <= 2;
  if (reviewNext) {
    reviewNext.disabled = reviewViewport.scrollLeft + reviewViewport.clientWidth >= reviewViewport.scrollWidth - 2;
  }
}

function scrollReviewCarousel(direction) {
  if (!reviewViewport || !reviewTrack || !reviewSlides.length) return;

  const gap = Number.parseFloat(window.getComputedStyle(reviewTrack).columnGap) || 0;
  const step = reviewSlides[0].getBoundingClientRect().width + gap;
  const visibleCount = Math.max(1, Math.floor((reviewViewport.clientWidth + gap) / step));
  reviewViewport.scrollBy({
    left: direction * step * Math.max(1, visibleCount - 1),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

if (reviewViewport && reviewTrack && reviewSlides.length) {
  let reviewScrollFrame = 0;
  reviewViewport.addEventListener(
    "scroll",
    () => {
      if (reviewScrollFrame) return;
      reviewScrollFrame = window.requestAnimationFrame(() => {
        reviewScrollFrame = 0;
        updateReviewCarousel();
      });
    },
    { passive: true }
  );
  window.addEventListener("resize", updateReviewCarousel);
  if (reviewPrev) reviewPrev.addEventListener("click", () => scrollReviewCarousel(-1));
  if (reviewNext) reviewNext.addEventListener("click", () => scrollReviewCarousel(1));
  reviewViewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollReviewCarousel(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  updateReviewCarousel();
}

comparisonSliders.forEach((comparison) => {
  const range = comparison.querySelector("[data-comparison-range]");
  if (!range) return;

  const updateComparison = () => {
    comparison.style.setProperty("--compare-position", `${range.value}%`);
    range.setAttribute("aria-valuetext", `${range.value}% of the before photo revealed`);
  };

  const updateFromPointer = (event) => {
    const bounds = comparison.getBoundingClientRect();
    if (!bounds.width) return;

    const position = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100));
    range.value = String(Math.round(position));
    updateComparison();
  };

  range.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    range.focus({ preventScroll: true });
    range.setPointerCapture(event.pointerId);
    comparison.classList.add("is-dragging");
    updateFromPointer(event);
  });

  range.addEventListener("pointermove", (event) => {
    if (range.hasPointerCapture(event.pointerId)) updateFromPointer(event);
  });

  const stopDragging = (event) => {
    if (range.hasPointerCapture(event.pointerId)) range.releasePointerCapture(event.pointerId);
    comparison.classList.remove("is-dragging");
  };

  range.addEventListener("pointerup", stopDragging);
  range.addEventListener("pointercancel", stopDragging);
  range.addEventListener("lostpointercapture", () => comparison.classList.remove("is-dragging"));

  range.addEventListener("input", updateComparison, { passive: true });
  range.addEventListener("focus", () => comparison.classList.add("is-focused"));
  range.addEventListener("blur", () => comparison.classList.remove("is-focused"));
  updateComparison();
});

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showHeroSlide(Number(dot.dataset.heroDot));
    startHeroSlideshow();
  });
});

if (typewriter && !prefersReducedMotion) {
  const phrases = (typewriter.dataset.phrases || "").split("|").filter(Boolean);
  let phraseIndex = 0;
  let characterIndex = phrases[0]?.length || 0;
  let deleting = false;

  function typeNextCharacter() {
    if (!phrases.length) return;
    const phrase = phrases[phraseIndex];
    typewriter.textContent = phrase.slice(0, characterIndex);
    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1750);
      return;
    }
    if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      window.setTimeout(typeNextCharacter, 240);
      return;
    }
    characterIndex += deleting ? -1 : 1;
    window.setTimeout(typeNextCharacter, deleting ? 34 : 68);
  }

  window.setTimeout(typeNextCharacter, 1200);
}

function closeMobileNav() {
  nav?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
  serviceMenuToggles.forEach((toggle) => {
    toggle.setAttribute("aria-expanded", "false");
    const menu = document.getElementById(toggle.getAttribute("aria-controls"));
    if (menu) menu.hidden = true;
  });
}

serviceMenuToggles.forEach((toggle) => {
  const menu = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.hidden = isOpen;
  });
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) {
      closeMobileNav();
      return;
    }
    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a, .nav-cta")) closeMobileNav();
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
  revealObserver.observe(element);
});

window.setTimeout(() => {
  document.querySelectorAll(".reveal").forEach((element) => {
    const box = element.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) {
      element.classList.add("is-visible");
    }
  });
}, 80);

function openContactModal(event) {
  if (!contactModal) return;
  if (contactWhatsAppLink && !event?.currentTarget?.matches("[data-estimate-contact]")) {
    contactWhatsAppLink.href = "https://wa.me/18432518864";
  }
  lastFocusedElement = document.activeElement;
  contactModal.classList.add("is-open");
  contactModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const firstLink = contactModal.querySelector("a");
  if (firstLink) firstLink.focus();
}

function closeContactModal() {
  if (!contactModal) return;
  contactModal.classList.remove("is-open");
  contactModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function openChat() {
  if (!chatPanel || !chatToggle) return;
  chatPanel.classList.add("is-open");
  chatPanel.setAttribute("aria-hidden", "false");
  chatToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("chat-open");
  if (chatInput) chatInput.focus();
}

function closeChat() {
  if (!chatPanel || !chatToggle) return;
  chatPanel.classList.remove("is-open");
  chatPanel.setAttribute("aria-hidden", "true");
  chatToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("chat-open");
  chatToggle.focus();
}

function getFaqAnswer(question) {
  const value = question.toLowerCase().replace(/[’']/g, "").trim();

  if (/\b(price|pricing|cost|estimate|quote|budget)\b/.test(value)) {
    return "There isn't one price for every project. Cost depends on the area, site, materials, and work involved. Call or text (843) 251-8864 to discuss an estimate.";
  }
  if (/\b(how long|timeline|time|schedule|duration|days|weeks)\b/.test(value)) {
    return "The time needed depends on the project size, materials, site conditions, and scope. Contact the team with a few details to discuss scheduling.";
  }
  if (/\b(area|areas|location|locations|serve|service area|where)\b/.test(value)) {
    return "Service availability depends on location. Call or text the team with your city or ZIP code and they can confirm whether they can help.";
  }
  if (/\b(process|start|begin|first|steps)\b/.test(value)) {
    return "Start by sharing what you want to build and where. The team can talk through the site, materials, scope, and next steps for your project.";
  }
  if (/\b(review|reviews|rating|google)\b/.test(value)) {
    return "The Google review summaries mention punctuality, attention to detail, and cleanup. Use View on Google to read the original reviews.";
  }
  if (/\b(clean|cleanup|maintenance|maintain|sealing|seal)\b/.test(value)) {
    return "Care depends on the surface and materials. Ask the team about cleanup, sealing, and maintenance for the specific work at your property.";
  }
  if (/\b(contact|call|text|whatsapp|phone|human|person|talk)\b/.test(value)) {
    return "Call, text, or message Pavers' Crete LLC on WhatsApp at (843) 251-8864. Choose Contact the team below to pick an option.";
  }
  if (/\b(services?|pavers?|patios?|pools?|walkways?|concrete|retaining wall|steps?|install|stone|travertine|porcelain|fire ?pits?|fireplaces?|kitchens?|grill|lights?|lighting)\b/.test(value)) {
    return "The team builds paver patios and walkways, pool decks, natural stone and porcelain surfaces, retaining walls and steps, fire pits and outdoor kitchens, outdoor lighting, and concrete. Browse the portfolio to see each kind of work.";
  }

  return "I don't have that detail. Contact the team at (843) 251-8864 and choose WhatsApp, text, or call to ask about your project.";
}

function appendChatMessage(message, sender, includeReviewLink = false) {
  if (!chatLog) return;
  const article = document.createElement("article");
  article.className = `chat-message ${sender === "user" ? "is-user" : "is-bot"}`;
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  article.append(paragraph);

  if (sender === "bot") {
    if (includeReviewLink) {
      const reviewLink = document.createElement("a");
      reviewLink.className = "chat-review-link";
      reviewLink.href = "https://www.google.com/maps?cid=13667308921485443592";
      reviewLink.target = "_blank";
      reviewLink.rel = "noopener";
      reviewLink.textContent = "View on Google";
      article.append(reviewLink);
    }
    const contactButton = document.createElement("button");
    contactButton.className = "chat-contact-button";
    contactButton.type = "button";
    contactButton.dataset.chatContact = "";
    contactButton.textContent = "Contact the team";
    article.append(contactButton);
  }

  chatLog.append(article);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function submitChatQuestion(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  appendChatMessage(cleanQuestion, "user");
  appendChatMessage(getFaqAnswer(cleanQuestion), "bot", /\b(review|reviews|rating|google)\b/i.test(cleanQuestion));
  if (chatSuggestions) chatSuggestions.hidden = true;
  if (chatInput) chatInput.value = "";
  if (chatInput) chatInput.focus();
}

if (chatToggle) chatToggle.addEventListener("click", openChat);
if (chatClose) chatClose.addEventListener("click", closeChat);

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitChatQuestion(chatInput.value);
  });
}

if (chatLog) {
  chatLog.addEventListener("click", (event) => {
    const questionButton = event.target.closest("[data-chat-question]");
    if (questionButton) submitChatQuestion(questionButton.dataset.chatQuestion);
    if (event.target.closest("[data-chat-contact]")) openContactModal();
  });
}

document.querySelectorAll("[data-chat-contact]").forEach((button) => {
  button.addEventListener("click", openContactModal);
});

contactTriggers.forEach((trigger) => {
  trigger.addEventListener("click", openContactModal);
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeContactModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeContactModal();
  if (chatPanel && chatPanel.classList.contains("is-open")) closeChat();
  if (nav && nav.classList.contains("is-open")) {
    closeMobileNav();
  }
});

const estimateRates = {
  "paver-patio": { label: "Paver patio", low: 20, high: 40, unit: "sq ft", market: "Published Horry County paver-hardscape range" },
  "paver-pool-deck": { label: "Paver pool deck", low: 20, high: 40, unit: "sq ft", market: "Published Horry County paver-hardscape range" },
  "paver-walkway": { label: "Paver walkway or landing", low: 20, high: 40, unit: "sq ft", market: "Published Horry County paver-hardscape range" },
  "concrete-flatwork": { label: "Concrete patio or slab", low: 6, high: 12, unit: "sq ft", market: "Published Horry County standard patio range" },
  "concrete-pool-deck": { label: "Concrete pool deck", low: 6, high: 18, unit: "sq ft", market: "Published concrete pool-deck planning range" },
  "retaining-wall": { label: "Retaining wall", low: 20, high: 60, unit: "sq ft of exposed wall face", market: "Published South Carolina retaining-wall planning range" },
};

const customEstimateLabels = {
  "stone-porcelain": "Natural stone or porcelain",
  "fire-kitchen": "Fire pit, fireplace, or outdoor kitchen",
  lighting: "Outdoor lighting",
  "steps-details": "Steps or finishing details",
};

function updateEstimateFields() {
  if (!estimateService) return;
  const service = estimateService.value;
  const fieldType = service === "retaining-wall" ? "wall" : customEstimateLabels[service] ? "custom" : "surface";

  estimateFieldGroups.forEach((group) => {
    const isActive = group.dataset.estimateFields === fieldType;
    group.hidden = !isActive;
    group.disabled = !isActive;
  });

  if (estimateReady) estimateReady.hidden = true;
  if (estimateEmpty) estimateEmpty.hidden = false;
}

if (estimatorForm && estimateService) {
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  estimateService.addEventListener("change", updateEstimateFields);
  updateEstimateFields();

  estimatorForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const service = estimateService.value;
    const rate = estimateRates[service];
    const location = estimatorForm.elements.location.value.trim();
    const removalNeeded = estimatorForm.elements.removal.checked;
    const siteWork = estimatorForm.elements.siteWork.checked;
    const details = estimatorForm.elements.details.value.trim();
    let quantity = 0;
    let dimensions = "";

    if (service === "retaining-wall") {
      const length = Number(estimatorForm.elements.wallLength.value);
      const height = Number(estimatorForm.elements.wallHeight.value);
      quantity = length * height;
      dimensions = `${length} ft long × ${height} ft average height`;
    } else if (rate) {
      const length = Number(estimatorForm.elements.surfaceLength.value);
      const width = Number(estimatorForm.elements.width.value);
      quantity = length * width;
      dimensions = `${length} ft × ${width} ft (${Math.round(quantity)} sq ft)`;
    }

    estimateEmpty.hidden = true;
    estimateReady.hidden = false;

    const locationLabel = location || "Horry County, SC planning range";
    let messageLines = [
      "Hi, I used the project estimator on your website.",
      `Project: ${rate ? rate.label : customEstimateLabels[service]}`,
      `Location: ${locationLabel}`,
    ];

    if (rate) {
      const low = quantity * rate.low;
      const high = quantity * rate.high;
      estimateTotals.hidden = false;
      estimateHeading.textContent = "Estimated project range";
      estimateLow.textContent = currency.format(low);
      estimateHigh.textContent = currency.format(high);
      estimateSummary.textContent = `${dimensions} · ${currency.format(rate.low)}–${currency.format(rate.high)} per ${rate.unit}.`;
      estimateNote.textContent = `${rate.market}. This is a preliminary budget range, not a company quote. Site review may change it.`;
      messageLines.push(`Approximate size: ${dimensions}`);
      messageLines.push(`Preliminary market range: ${currency.format(low)}–${currency.format(high)} (not a final quote)`);
    } else {
      estimateTotals.hidden = true;
      estimateHeading.textContent = "This work needs a closer look.";
      estimateSummary.textContent = details || "This kind of work depends on the layout, materials, and access at the property.";
      estimateNote.textContent = "There is no reliable flat rate for this kind of work. Send a short description and the team can talk through the next step.";
      messageLines.push(`Project details: ${details || `I'd like help estimating: ${customEstimateLabels[service].toLowerCase()}.`}`);
    }

    const conditions = [];
    if (removalNeeded) conditions.push("Existing surface removal may be needed");
    if (siteWork) conditions.push("Limited access, grading, or drainage may be involved");
    if (conditions.length) {
      estimateNote.textContent += ` Not included: ${conditions.join("; ")}.`;
      messageLines.push(`Site notes: ${conditions.join("; ")}`);
    }

    contactWhatsAppLink.href = `https://wa.me/18432518864?text=${encodeURIComponent(messageLines.join("\n"))}`;
  });
}

// ----- Portfolio filters -----

const portfolioGroupsWrap = document.querySelector("[data-pf-groups]");

if (portfolioGroupsWrap) {
  const groups = Array.from(portfolioGroupsWrap.querySelectorAll("[data-pf-group]"));
  const groupSlugs = groups.map((group) => group.dataset.pfGroup);
  const filterBar = document.querySelector("[data-pf-filterbar]");
  const filterScroller = document.querySelector("[data-pf-filter-scroll]");
  const chips = Array.from(document.querySelectorAll("[data-pf-filterbar] [data-pf-filter]"));
  const gallery = document.getElementById("gallery");
  let activeFilter = "all";

  const applyFilter = (slug) => {
    activeFilter = groupSlugs.includes(slug) ? slug : "all";
    portfolioGroupsWrap.dataset.pfMode = activeFilter === "all" ? "all" : "single";
    groups.forEach((group) => {
      group.hidden = activeFilter !== "all" && group.dataset.pfGroup !== activeFilter;
    });
    chips.forEach((chip) => {
      const isActive = chip.dataset.pfFilter === activeFilter;
      chip.setAttribute("aria-current", String(isActive));
      if (isActive && filterScroller) {
        const left = chip.offsetLeft - (filterScroller.clientWidth - chip.offsetWidth) / 2;
        filterScroller.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  };

  const scrollToGallery = () => {
    if (!gallery) return;
    const top = gallery.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0) + 1;
    if (window.scrollY > top || window.scrollY < top - window.innerHeight * 0.4) {
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-pf-filter]");
    if (!trigger) return;
    event.preventDefault();
    const slug = trigger.dataset.pfFilter;
    history.pushState(null, "", slug === "all" ? "#all" : `#${slug}`);
    applyFilter(slug);
    scrollToGallery();
  });

  const syncWithHash = () => {
    const slug = window.location.hash.slice(1);
    // Hashes such as #reviews or #videos point to other sections; keep the current filter for those.
    if (slug === "all" || groupSlugs.includes(slug)) {
      applyFilter(slug);
      window.requestAnimationFrame(scrollToGallery);
    } else if (!slug) {
      applyFilter("all");
    }
  };

  window.addEventListener("popstate", syncWithHash);
  window.addEventListener("hashchange", syncWithHash);
  syncWithHash();

  if (filterBar) {
    const stuckObserver = new IntersectionObserver(
      ([entry]) => filterBar.classList.toggle("is-stuck", entry.intersectionRatio < 1),
      { rootMargin: `-${(header ? header.offsetHeight : 72) + 1}px 0px 0px 0px`, threshold: [1] }
    );
    stuckObserver.observe(filterBar);
  }
}

// ----- Photo viewer (portfolio and service pages) -----

const photoViewer = document.querySelector("[data-pf-lightbox]");

if (photoViewer) {
  const viewerImage = photoViewer.querySelector("[data-pf-image]");
  const viewerCaption = photoViewer.querySelector("[data-pf-caption]");
  const viewerCount = photoViewer.querySelector("[data-pf-count]");
  const viewerStage = photoViewer.querySelector("[data-pf-stage]");
  const viewerClose = photoViewer.querySelector("[data-pf-close]");
  const viewerPrev = photoViewer.querySelector("[data-pf-prev]");
  const viewerNext = photoViewer.querySelector("[data-pf-next]");
  const preloaded = new Set();
  let viewerItems = [];
  let viewerIndex = 0;
  let viewerLabel = "";
  let viewerReturnFocus = null;
  let pointerStartX = null;
  let swipedAt = 0;

  const preload = (index) => {
    const item = viewerItems[(index + viewerItems.length) % viewerItems.length];
    if (!item || preloaded.has(item.src)) return;
    preloaded.add(item.src);
    const image = new Image();
    image.src = item.src;
  };

  const showPhoto = (index) => {
    if (!viewerItems.length) return;
    viewerIndex = (index + viewerItems.length) % viewerItems.length;
    const item = viewerItems[viewerIndex];
    photoViewer.classList.add("is-loading");
    viewerImage.onload = () => photoViewer.classList.remove("is-loading");
    viewerImage.src = item.src;
    viewerImage.alt = item.caption;
    viewerCaption.textContent = item.caption;
    viewerCount.textContent = `${viewerLabel} · ${viewerIndex + 1} / ${viewerItems.length}`;
    const single = viewerItems.length < 2;
    viewerPrev.hidden = single;
    viewerNext.hidden = single;
    preload(viewerIndex + 1);
    preload(viewerIndex - 1);
  };

  const openViewer = (trigger) => {
    const collection = trigger.closest("[data-pf-collection]");
    const triggers = collection ? Array.from(collection.querySelectorAll("[data-pf-open]")) : [trigger];
    viewerItems = triggers.map((button) => ({ src: button.dataset.src, caption: button.dataset.caption || "" }));
    viewerLabel = collection?.dataset.pfLabel || "Project photos";
    viewerReturnFocus = trigger;
    photoViewer.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => photoViewer.classList.add("is-open"));
    showPhoto(triggers.indexOf(trigger));
    viewerClose.focus({ preventScroll: true });
  };

  const closeViewer = () => {
    if (photoViewer.hidden) return;
    photoViewer.classList.remove("is-open");
    photoViewer.hidden = true;
    viewerImage.removeAttribute("src");
    document.body.classList.remove("modal-open");
    if (viewerReturnFocus) viewerReturnFocus.focus({ preventScroll: true });
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-pf-open]");
    if (trigger) openViewer(trigger);
  });

  viewerClose.addEventListener("click", closeViewer);
  viewerPrev.addEventListener("click", () => showPhoto(viewerIndex - 1));
  viewerNext.addEventListener("click", () => showPhoto(viewerIndex + 1));
  photoViewer.addEventListener("click", (event) => {
    if (Date.now() - swipedAt < 400) return;
    if (event.target === photoViewer || event.target === viewerStage) closeViewer();
  });

  photoViewer.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeViewer();
    } else if (event.key === "ArrowLeft") {
      showPhoto(viewerIndex - 1);
    } else if (event.key === "ArrowRight") {
      showPhoto(viewerIndex + 1);
    } else if (event.key === "Tab") {
      const focusable = [viewerClose, viewerPrev, viewerNext].filter((element) => !element.hidden);
      const position = focusable.indexOf(document.activeElement);
      event.preventDefault();
      const next = event.shiftKey ? position - 1 : position + 1;
      focusable[(next + focusable.length) % focusable.length].focus();
    }
  });

  viewerStage.addEventListener("pointerdown", (event) => {
    pointerStartX = event.clientX;
  });
  viewerStage.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) > 45) {
      swipedAt = Date.now();
      showPhoto(viewerIndex + (distance < 0 ? 1 : -1));
    }
  });
  viewerStage.addEventListener("pointercancel", () => {
    pointerStartX = null;
  });
}
