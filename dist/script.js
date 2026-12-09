const pageLang = document.documentElement.lang === "es" ? "es" : "en";

const i18n = {
  en: {
    compareValue: (value) => `${value}% of the before photo revealed`,
    viewerLabel: "Project photos",
    viewOnGoogle: "View on Google",
    contactTeam: "Contact the team",
    faq: {
      price: "There isn't one price for every project. Cost depends on the area, site, materials, and work involved. Call or text (843) 780-0840 to discuss an estimate.",
      time: "The time needed depends on the project size, materials, site conditions, and scope. Contact the team with a few details to discuss scheduling.",
      area: "We are based in Myrtle Beach and work throughout Horry County, South Carolina. We also take out-of-state projects: NC, VA, OH, NY, and more. Call or text (843) 780-0840 with your city and a few details about the project.",
      process: "Start by sharing what you want to build and where. The team can talk through the site, materials, scope, and next steps for your project.",
      reviews: "The Google review summaries mention punctuality, attention to detail, and cleanup. Use View on Google to read the original reviews.",
      care: "Care depends on the surface and materials. Ask the team about cleanup, sealing, and maintenance for the specific work at your property.",
      contact: "Call or text (843) 780-0840, text or WhatsApp (843) 251-8864, or email paverscrete@gmail.com. Choose Contact the team below to pick an option.",
      services: "Our services include custom paver patios, pool decks, natural stone, porcelain installations, retaining walls, outdoor kitchens, fire features, landscape lighting, concrete work, and much more. Browse the portfolio to see each kind of work.",
      fallback: "I don't have that detail. Call or text the team at (843) 780-0840 to ask about your project.",
      greeting: "Hi! I can answer questions about services, estimates, timing, and service areas, in English or Spanish. What would you like to know?",
      thanks: "You're welcome! If you have another question, type it here. For details about your property, call or text the team at (843) 780-0840.",
      language: "You can write to me in English or Spanish, and I'll answer in the same language. To talk with the team, call or text (843) 780-0840.",
    },
    siteInOtherLanguage: "View this site in English",
    estimate: {
      // Labels and the source of each range. The numbers are in `estimateRates` below.
      rates: {
        "paver-patio": { label: "Paver patio", unit: "sq ft", market: "2026 installed range for concrete pavers in the Myrtle Beach area and on the South Carolina coast" },
        "paver-walkway": { label: "Paver walkway or landing", unit: "sq ft", market: "2026 installed range for concrete pavers in the Myrtle Beach area and on the South Carolina coast" },
        "paver-pool-deck": { label: "Paver pool deck", unit: "sq ft", market: "2026 installed range for concrete paver pool decks; pool coping is priced separately" },
        travertine: { label: "Travertine or natural stone", unit: "sq ft", market: "2026 installed range for travertine on the South Carolina coast" },
        porcelain: { label: "Porcelain pavers", unit: "sq ft", market: "2026 installed range for outdoor porcelain pavers" },
        "concrete-flatwork": { label: "Concrete patio or slab (broom finish)", unit: "sq ft", market: "2026 installed range for broom-finish concrete in the Myrtle Beach area" },
        "concrete-stamped": { label: "Stamped concrete patio", unit: "sq ft", market: "2026 installed range for stamped concrete in the Myrtle Beach area" },
        "concrete-pool-deck": { label: "Concrete pool deck", unit: "sq ft", market: "2026 installed range for broom-finish concrete pool decks" },
        "retaining-wall": { label: "Retaining wall", unit: "sq ft of exposed wall face", market: "2026 installed range for segmental block walls with drainage stone" },
        steps: { label: "Steps", unit: "step", countLabel: "Number of steps", market: "2026 installed range for paver or block steps about 4 to 5 ft wide" },
        lighting: { label: "Outdoor lighting", unit: "light", countLabel: "Number of lights", market: "2026 installed range for low-voltage lights, including a share of the transformer and wiring" },
        "fire-pit": { label: "Wood-burning fire pit", market: "2026 installed range for a block or paver fire pit" },
        "gas-fire": { label: "Gas fire pit or fire table", market: "2026 installed range for a gas fire pit or fire table; running the gas line is priced separately" },
        fireplace: { label: "Outdoor fireplace", market: "2026 installed range for a block or stone outdoor fireplace" },
        "grill-island": { label: "Grill island", market: "2026 installed range for a built-in grill island" },
        "outdoor-kitchen": { label: "Outdoor kitchen", market: "2026 installed range for an outdoor kitchen with a grill, sink, and refrigerator" },
      },
      other: "Something else",
      wallDimensions: (length, height) => `${length} ft long × ${height} ft average height`,
      surfaceDimensions: (length, width, area) => `${length} ft × ${width} ft (${area} sq ft)`,
      countDimensions: (label, count) => `${label}: ${count}`,
      greeting: "Hi, I used the project estimator on your website.",
      project: "Project",
      heading: "Estimated project range",
      summary: (dimensions, low, high, unit) => `${dimensions} · ${low}–${high} per ${unit}.`,
      fixedSummary: (low, high) => `One typical feature · ${low}–${high}.`,
      removalSummary: (low, high) => ` Includes removing the existing surface at ${low}–${high} per sq ft.`,
      removalIncluded: "Includes removing the existing surface",
      note: (market) => `${market}. This is a preliminary budget range, not a company quote. Site review may change it.`,
      size: "Approximate size",
      range: (low, high) => `Preliminary market range: ${low}–${high} (not a final quote)`,
      customHeading: "This work needs a closer look.",
      customSummary: "This kind of work depends on the layout, materials, and access at the property.",
      customNote: "There is no reliable flat rate for this kind of work. Send a short description and the team can talk through the next step.",
      details: "Project details",
      detailsDefault: "I'd like help with a project that is not on the list.",
      removal: "Existing surface removal may be needed",
      siteWork: "Limited access, grading, or drainage may be involved",
      notIncluded: (list) => ` Not included: ${list}.`,
      siteNotes: "Site notes",
    },
  },
  es: {
    compareValue: (value) => `${value}% de la foto de antes visible`,
    viewerLabel: "Fotos de proyectos",
    viewOnGoogle: "Ver en Google",
    contactTeam: "Contactar al equipo",
    faq: {
      price: "No hay un solo precio para todos los proyectos. El costo depende del área, el terreno, los materiales y el trabajo. Llame o envíe un mensaje al (843) 780-0840 para hablar de un presupuesto.",
      time: "El tiempo depende del tamaño del proyecto, los materiales, las condiciones del terreno y el alcance. Contacte al equipo con algunos detalles para platicar sobre las fechas.",
      area: "Tenemos base en Myrtle Beach y trabajamos en todo el condado de Horry, Carolina del Sur. También aceptamos proyectos fuera del estado: NC, VA, OH, NY y más. Llame o envíe un mensaje al (843) 780-0840 con su ciudad y algunos detalles del proyecto.",
      process: "Empiece por contarnos qué quiere construir y dónde. El equipo puede platicar sobre el terreno, los materiales, el alcance y los siguientes pasos de su proyecto.",
      reviews: "Los resúmenes de reseñas de Google mencionan puntualidad, atención al detalle y limpieza. Use “Ver en Google” para leer las reseñas originales.",
      care: "El cuidado depende de la superficie y los materiales. Pregunte al equipo sobre limpieza, sellado y mantenimiento para el trabajo en su propiedad.",
      contact: "Llame o envíe un mensaje al (843) 780-0840, escriba por mensaje de texto o WhatsApp al (843) 251-8864, o mande un correo a paverscrete@gmail.com. Elija “Contactar al equipo” abajo para escoger una opción.",
      services: "Nuestros servicios incluyen patios de adoquín a la medida, áreas de piscina, piedra natural, instalaciones de porcelanato, muros de contención, cocinas exteriores, elementos de fuego, iluminación de jardín, trabajos de concreto y mucho más. Vea el portafolio para conocer cada tipo de trabajo.",
      fallback: "No tengo ese dato. Llame o envíe un mensaje al equipo al (843) 780-0840 para preguntar sobre su proyecto.",
      greeting: "¡Hola! Puedo responder preguntas sobre servicios, presupuestos, tiempos y zonas de servicio, en español o en inglés. ¿Qué le gustaría saber?",
      thanks: "¡Con gusto! Si tiene otra pregunta, escríbala aquí. Para detalles de su propiedad, llame o envíe un mensaje al equipo al (843) 780-0840.",
      language: "Puede escribirme en español o en inglés y le respondo en el mismo idioma. Para hablar con el equipo, llame o envíe un mensaje al (843) 780-0840.",
    },
    siteInOtherLanguage: "Ver este sitio en español",
    estimate: {
      rates: {
        "paver-patio": { label: "Patio de adoquín", unit: "pie cuadrado", market: "Rango instalado de 2026 para adoquines de concreto en el área de Myrtle Beach y la costa de Carolina del Sur" },
        "paver-walkway": { label: "Camino o descanso de adoquín", unit: "pie cuadrado", market: "Rango instalado de 2026 para adoquines de concreto en el área de Myrtle Beach y la costa de Carolina del Sur" },
        "paver-pool-deck": { label: "Área de piscina de adoquín", unit: "pie cuadrado", market: "Rango instalado de 2026 para áreas de piscina de adoquín de concreto; el remate de la piscina se cotiza aparte" },
        travertine: { label: "Travertino o piedra natural", unit: "pie cuadrado", market: "Rango instalado de 2026 para travertino en la costa de Carolina del Sur" },
        porcelain: { label: "Adoquines de porcelanato", unit: "pie cuadrado", market: "Rango instalado de 2026 para adoquines de porcelanato de exterior" },
        "concrete-flatwork": { label: "Patio o losa de concreto (acabado de escoba)", unit: "pie cuadrado", market: "Rango instalado de 2026 para concreto con acabado de escoba en el área de Myrtle Beach" },
        "concrete-stamped": { label: "Patio de concreto estampado", unit: "pie cuadrado", market: "Rango instalado de 2026 para concreto estampado en el área de Myrtle Beach" },
        "concrete-pool-deck": { label: "Área de piscina de concreto", unit: "pie cuadrado", market: "Rango instalado de 2026 para áreas de piscina de concreto con acabado de escoba" },
        "retaining-wall": { label: "Muro de contención", unit: "pie cuadrado de cara visible del muro", market: "Rango instalado de 2026 para muros de bloque segmentado con piedra de drenaje" },
        steps: { label: "Escalones", unit: "escalón", countLabel: "Número de escalones", market: "Rango instalado de 2026 para escalones de adoquín o bloque de unos 4 a 5 pies de ancho" },
        lighting: { label: "Iluminación exterior", unit: "luz", countLabel: "Número de luces", market: "Rango instalado de 2026 para luces de bajo voltaje, incluida una parte del transformador y el cableado" },
        "fire-pit": { label: "Fogatero de leña", market: "Rango instalado de 2026 para un fogatero de bloque o adoquín" },
        "gas-fire": { label: "Fogatero o mesa de fuego de gas", market: "Rango instalado de 2026 para un fogatero o mesa de fuego de gas; la línea de gas se cotiza aparte" },
        fireplace: { label: "Chimenea exterior", market: "Rango instalado de 2026 para una chimenea exterior de bloque o piedra" },
        "grill-island": { label: "Isla para asador", market: "Rango instalado de 2026 para una isla con asador integrado" },
        "outdoor-kitchen": { label: "Cocina exterior", market: "Rango instalado de 2026 para una cocina exterior con asador, tarja y refrigerador" },
      },
      other: "Otro trabajo",
      wallDimensions: (length, height) => `${length} pies de largo × ${height} pies de altura promedio`,
      surfaceDimensions: (length, width, area) => `${length} × ${width} pies (${area} pies cuadrados)`,
      countDimensions: (label, count) => `${label}: ${count}`,
      greeting: "Hola, usé la calculadora de proyectos de su sitio web.",
      project: "Proyecto",
      heading: "Rango estimado del proyecto",
      summary: (dimensions, low, high, unit) => `${dimensions} · ${low}–${high} por ${unit}.`,
      fixedSummary: (low, high) => `Un elemento típico · ${low}–${high}.`,
      removalSummary: (low, high) => ` Incluye quitar la superficie existente a ${low}–${high} por pie cuadrado.`,
      removalIncluded: "Incluye quitar la superficie existente",
      note: (market) => `${market}. Es un rango preliminar para presupuestar, no una cotización de la empresa. La revisión del sitio puede cambiarlo.`,
      size: "Tamaño aproximado",
      range: (low, high) => `Rango preliminar del mercado: ${low}–${high} (no es una cotización final)`,
      customHeading: "Este trabajo necesita una revisión más detallada.",
      customSummary: "Este tipo de trabajo depende del trazo, los materiales y el acceso en la propiedad.",
      customNote: "No hay una tarifa fija confiable para este tipo de trabajo. Envíe una breve descripción y el equipo le dirá cuál es el siguiente paso.",
      details: "Detalles del proyecto",
      detailsDefault: "Me gustaría ayuda con un proyecto que no está en la lista.",
      removal: "Puede ser necesario quitar la superficie existente",
      siteWork: "Puede haber acceso limitado, nivelación o drenaje",
      notIncluded: (list) => ` No incluye: ${list.charAt(0).toLowerCase()}${list.slice(1).replace(/; P/g, "; p")}.`,
      siteNotes: "Notas del sitio",
    },
  },
};

const text = i18n[pageLang];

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
const estimateCountLabel = document.querySelector("[data-estimate-count-label]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let currentSlide = 0;
let lastFocusedElement = null;
let slideTimer;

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
    range.setAttribute("aria-valuetext", text.compareValue(range.value));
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

const touchScreen = window.matchMedia("(pointer: coarse)");
const phoneScreen = window.matchMedia("(max-width: 620px)");

function openChat() {
  if (!chatPanel || !chatToggle) return;
  chatPanel.classList.add("is-open");
  chatPanel.setAttribute("aria-hidden", "false");
  chatToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("chat-open");
  // On phones, opening the keyboard right away would hide the greeting and the suggestions.
  if (chatInput && !touchScreen.matches) chatInput.focus();
  fitChatToKeyboard();
}

function closeChat() {
  if (!chatPanel || !chatToggle) return;
  chatPanel.classList.remove("is-open");
  chatPanel.setAttribute("aria-hidden", "true");
  chatToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("chat-open");
  fitChatToKeyboard();
  chatToggle.focus();
}

// Phones keep the page size when the keyboard opens and only shrink the visible area,
// so the panel is moved into that visible area to keep the header and the input on screen.
function fitChatToKeyboard() {
  if (!chatPanel) return;
  const viewport = window.visualViewport;
  const layoutHeight = document.documentElement.clientHeight;
  const keyboardOpen =
    chatPanel.classList.contains("is-open") &&
    phoneScreen.matches &&
    viewport &&
    viewport.scale < 1.05 &&
    layoutHeight - viewport.height > 120;

  chatPanel.classList.toggle("is-keyboard", Boolean(keyboardOpen));
  if (keyboardOpen) {
    chatPanel.style.setProperty("--chat-top", `${Math.round(viewport.offsetTop + 8)}px`);
    chatPanel.style.setProperty("--chat-height", `${Math.round(viewport.height - 16)}px`);
  } else {
    chatPanel.style.removeProperty("--chat-top");
    chatPanel.style.removeProperty("--chat-height");
  }
  if (chatLog) chatLog.scrollTop = chatLog.scrollHeight;
}

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", fitChatToKeyboard);
  window.visualViewport.addEventListener("scroll", fitChatToKeyboard);
}
window.addEventListener("resize", fitChatToKeyboard);

const faqTopics = [
  ["language", /\b(spanish|english|espanol|ingles|idioma|idiomas|language|languages)\b/],
  ["price", /\b(price|prices|pricing|cost|costs|how much|estimate|estimates|quote|quotes|budget|rates?|precios?|costos?|cuesta|cuestan|cobran|cobra|cuanto sale|cotizacion|cotizar|presupuestos?|estimado)\b/],
  ["time", /\b(how long|timeline|time|schedule|duration|days|weeks|cuanto tarda|cuanto tiempo|tiempos?|tarda|tardan|duracion|dias|semanas|fechas)\b/],
  ["area", { en: /\b(area|areas|location|locations|serve|service area|where|work in|near me|come to|travel|county|city|state|states|out of state|outside|zona|zonas|donde)\b/, es: /\b(zonas?|ubicacion|donde|condado|ciudad|ciudades|trabajan en|trabajan por|cubren|atienden|llegan|vienen a|estado|estados|fuera|where|service area|location)\b/ }],
  ["process", /\b(process|start|begin|first|steps|proceso|empezar|comenzar|iniciar|primer paso|pasos)\b/],
  ["reviews", /\b(review|reviews|rating|google|resenas?|calificacion|opiniones)\b/],
  ["care", /\b(clean|cleanup|maintenance|maintain|sealing|seal|limpieza|limpiar|mantenimiento|sellado|sellar|sellador)\b/],
  ["contact", /\b(contact|call|text|whatsapp|phone|email|e-mail|mail|human|person|talk|contacto|contactar|llamar|llamada|mensaje|telefono|correo|persona|hablar)\b/],
  ["services", /\b(services?|pavers?|patios?|pools?|walkways?|driveways?|concrete|retaining wall|steps?|install|stone|travertine|porcelain|fire ?pits?|fireplaces?|kitchens?|grill|lights?|lighting|servicios?|adoquin|adoquines|piscinas?|albercas?|caminos?|cocheras?|entradas?|concreto|muros?|escalones|piedra|travertino|porcelanato|porcelana|fogateros?|fogatas?|chimeneas?|cocinas?|parrillas?|asador|luces|iluminacion|instalan|ofrecen)\b/],
];

const greetingPattern = /^(hi|hello|hey|good (morning|afternoon|evening)|hola|buen[oa]s( (dias|tardes|noches))?|que tal|saludos)\b/;
const thanksPattern = /\b(thanks|thank you|thx|gracias)\b/;
const greetingPhrases = /\b(buen[oa]s (dias|tardes|noches)|good (morning|afternoon|evening))\b/g;

const normalizeQuestion = (question) => question.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’'¿?¡!.,;:]/g, " ").replace(/\s+/g, " ").trim();

const spanishWords = new Set(
  "que como cuanto cuanta cuantos cuantas donde cuando cual cuales quien quienes hola gracias precio precios costo costos cuesta cuestan cobran cobra tienen hacen hace trabajan ofrecen quiero quisiera necesito puedo pueden podrian para por con una uno unos unas los las el la del al mi mis su sus es son esta estan hay de en y o buenos buenas dias tardes noches piscina piscinas alberca albercas adoquin adoquines concreto muro muros escalones cocina cocinas presupuesto cotizacion zona zonas ciudad hablan habla espanol ingles ayuda tiempo tarda tardan casa se lo le ustedes usted tambien pero porque si muy mucho hacer instalan servicio servicios piedra entrada cochera fogata luces patios"
    .split(" ")
);
const englishWords = new Set(
  "the is are do does did you your how what where when which who much many can could would will i im my we our us need want looking price prices cost costs quote quotes hi hello hey thanks thank please of for to in on and or with have has get long take takes area areas serve offer services service pool pools deck decks wall walls steps kitchen kitchens lighting lights english spanish speak it this that there any from about build install installation estimate estimates make work yard backyard driveway walkway stone"
    .split(" ")
);

let chatLang = pageLang;

function detectLanguage(question) {
  const words = normalizeQuestion(question).split(/[^a-z]+/).filter(Boolean);
  let spanish = /[áéíóúñü¿¡]/i.test(question) ? 2 : 0;
  let english = 0;
  words.forEach((word) => {
    if (spanishWords.has(word)) spanish += 1;
    if (englishWords.has(word)) english += 1;
  });
  if (spanish > english) return "es";
  if (english > spanish) return "en";
  return chatLang;
}

function findTopic(value, lang) {
  const withoutGreeting = value.replace(greetingPhrases, " ");
  const match = faqTopics.find(([, pattern]) => (pattern instanceof RegExp ? pattern : pattern[lang]).test(withoutGreeting));
  if (match) return match[0];
  if (thanksPattern.test(value)) return "thanks";
  if (greetingPattern.test(value)) return "greeting";
  return "fallback";
}

function appendChatMessage(message, sender, options = {}) {
  if (!chatLog) return;
  const lang = options.lang || pageLang;
  const strings = i18n[lang];
  const article = document.createElement("article");
  article.className = `chat-message ${sender === "user" ? "is-user" : "is-bot"}`;
  if (lang !== pageLang) article.lang = lang;
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  article.append(paragraph);

  if (sender === "bot") {
    if (options.reviewLink) {
      const reviewLink = document.createElement("a");
      reviewLink.className = "chat-review-link";
      reviewLink.href = "https://www.google.com/maps?cid=13667308921485443592";
      reviewLink.target = "_blank";
      reviewLink.rel = "noopener";
      reviewLink.textContent = strings.viewOnGoogle;
      article.append(reviewLink);
    }
    const contactButton = document.createElement("button");
    contactButton.className = "chat-contact-button";
    contactButton.type = "button";
    contactButton.dataset.chatContact = "";
    contactButton.textContent = strings.contactTeam;
    article.append(contactButton);

    const otherSite = document.querySelector(".lang-switch");
    if (options.offerSite && otherSite) {
      const siteLink = document.createElement("a");
      siteLink.className = "chat-review-link chat-site-link";
      siteLink.href = otherSite.href;
      siteLink.hreflang = lang;
      siteLink.textContent = strings.siteInOtherLanguage;
      article.append(siteLink);
    }
  }

  chatLog.append(article);
  chatLog.scrollTop = chatLog.scrollHeight;
}

let siteOffered = false;

function submitChatQuestion(question, { keepKeyboard = true } = {}) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  const lang = detectLanguage(cleanQuestion);
  chatLang = lang;
  const topic = findTopic(normalizeQuestion(cleanQuestion), lang);
  const offerSite = lang !== pageLang && !siteOffered;
  if (offerSite) siteOffered = true;

  appendChatMessage(cleanQuestion, "user", { lang });
  appendChatMessage(i18n[lang].faq[topic], "bot", { lang, reviewLink: topic === "reviews", offerSite });
  if (chatSuggestions) chatSuggestions.hidden = true;
  if (chatInput) chatInput.value = "";
  // Tapping a suggestion on a phone should not pop the keyboard open.
  if (chatInput && (keepKeyboard || !touchScreen.matches)) chatInput.focus();
}

if (chatToggle) chatToggle.addEventListener("click", openChat);
if (chatClose) chatClose.addEventListener("click", closeChat);

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitChatQuestion(chatInput.value);
  });
  // Keep the input focused when the send button is tapped, so the phone keyboard stays open.
  const sendButton = chatForm.querySelector('button[type="submit"]');
  if (sendButton) sendButton.addEventListener("mousedown", (event) => event.preventDefault());
}

if (chatLog) {
  chatLog.addEventListener("click", (event) => {
    const questionButton = event.target.closest("[data-chat-question]");
    if (questionButton) submitChatQuestion(questionButton.dataset.chatQuestion, { keepKeyboard: false });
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

// Installed-cost planning ranges in USD for 2026 (labels and sources are in `text.estimate.rates`).
// kind: "area" = length × width, "wall" = length × average height of the exposed face,
// "count" = number of steps or lights, "fixed" = one typical feature.
const estimateRates = {
  "paver-patio": { kind: "area", low: 15, high: 30 },
  "paver-walkway": { kind: "area", low: 15, high: 30 },
  "paver-pool-deck": { kind: "area", low: 15, high: 30 },
  travertine: { kind: "area", low: 18, high: 30 },
  porcelain: { kind: "area", low: 22, high: 35 },
  "concrete-flatwork": { kind: "area", low: 6, high: 12 },
  "concrete-stamped": { kind: "area", low: 12, high: 18 },
  "concrete-pool-deck": { kind: "area", low: 8, high: 14 },
  "retaining-wall": { kind: "wall", low: 25, high: 45 },
  steps: { kind: "count", low: 400, high: 900 },
  lighting: { kind: "count", low: 150, high: 300 },
  "fire-pit": { kind: "fixed", low: 1500, high: 4000 },
  "gas-fire": { kind: "fixed", low: 3500, high: 8000 },
  fireplace: { kind: "fixed", low: 6000, high: 20000 },
  "grill-island": { kind: "fixed", low: 3000, high: 10000 },
  "outdoor-kitchen": { kind: "fixed", low: 10000, high: 20000 },
};

// Removing and hauling away an existing slab or surface, per square foot. Added to "area" work only.
const removalRate = { low: 2, high: 6 };

const estimateKind = (service) => estimateRates[service]?.kind || "custom";
const estimateFieldGroup = { area: "surface", wall: "wall", count: "count", fixed: "fixed", custom: "custom" };

function updateEstimateFields() {
  if (!estimateService) return;
  const service = estimateService.value;
  const activeGroup = estimateFieldGroup[estimateKind(service)];

  estimateFieldGroups.forEach((group) => {
    const isActive = group.dataset.estimateFields === activeGroup;
    group.hidden = !isActive;
    if (group instanceof HTMLFieldSetElement) group.disabled = !isActive;
  });

  const countLabel = text.estimate.rates[service]?.countLabel;
  if (estimateCountLabel && countLabel) estimateCountLabel.textContent = countLabel;
  if (estimateReady) estimateReady.hidden = true;
  if (estimateEmpty) estimateEmpty.hidden = false;
}

if (estimatorForm && estimateService) {
  const copy = text.estimate;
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
    const kind = estimateKind(service);
    const rate = kind === "custom" ? null : { ...estimateRates[service], ...copy.rates[service] };
    const fields = estimatorForm.elements;
    const removalNeeded = fields.removal.checked;
    const siteWork = fields.siteWork.checked;
    const details = fields.details.value.trim();
    let quantity = 1;
    let dimensions = "";

    if (kind === "wall") {
      const length = Number(fields.wallLength.value);
      const height = Number(fields.wallHeight.value);
      quantity = length * height;
      dimensions = copy.wallDimensions(length, height);
    } else if (kind === "area") {
      const length = Number(fields.surfaceLength.value);
      const width = Number(fields.width.value);
      quantity = length * width;
      dimensions = copy.surfaceDimensions(length, width, Math.round(quantity));
    } else if (kind === "count") {
      quantity = Math.max(1, Math.round(Number(fields.count.value)));
      dimensions = copy.countDimensions(rate.countLabel, quantity);
    }

    estimateEmpty.hidden = true;
    estimateReady.hidden = false;

    const messageLines = [copy.greeting, `${copy.project}: ${rate ? rate.label : copy.other}`];
    const conditions = [];

    if (rate) {
      let low = quantity * rate.low;
      let high = quantity * rate.high;
      let summary = kind === "fixed"
        ? copy.fixedSummary(currency.format(rate.low), currency.format(rate.high))
        : copy.summary(dimensions, currency.format(rate.low), currency.format(rate.high), rate.unit);
      const removalAdded = removalNeeded && kind === "area";
      if (removalAdded) {
        low += quantity * removalRate.low;
        high += quantity * removalRate.high;
        summary += copy.removalSummary(currency.format(removalRate.low), currency.format(removalRate.high));
      } else if (removalNeeded) {
        conditions.push(copy.removal);
      }

      estimateTotals.hidden = false;
      estimateHeading.textContent = copy.heading;
      estimateLow.textContent = currency.format(low);
      estimateHigh.textContent = currency.format(high);
      estimateSummary.textContent = summary;
      estimateNote.textContent = copy.note(rate.market);
      if (kind === "count") messageLines.push(dimensions);
      else if (dimensions) messageLines.push(`${copy.size}: ${dimensions}`);
      if (removalAdded) messageLines.push(copy.removalIncluded);
      messageLines.push(copy.range(currency.format(low), currency.format(high)));
    } else {
      estimateTotals.hidden = true;
      estimateHeading.textContent = copy.customHeading;
      estimateSummary.textContent = details || copy.customSummary;
      estimateNote.textContent = copy.customNote;
      messageLines.push(`${copy.details}: ${details || copy.detailsDefault}`);
      if (removalNeeded) conditions.push(copy.removal);
    }

    if (siteWork) conditions.push(copy.siteWork);
    if (conditions.length) {
      estimateNote.textContent += copy.notIncluded(conditions.join("; "));
      messageLines.push(`${copy.siteNotes}: ${conditions.join("; ")}`);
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
    viewerLabel = collection?.dataset.pfLabel || text.viewerLabel;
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
