const body = document.body;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const pageParams = new URLSearchParams(window.location.search);
const skipIntro = pageParams.has("skipintro");

if (pageParams.has("qa")) body.classList.add("qa-mode");

if (skipIntro) {
  body.classList.add("preview-mode");
  if (window.location.hash) {
    window.requestAnimationFrame(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    });
  }
}

const headerMenuButton = document.querySelector(".menu-button");
const siteMenu = document.querySelector(".site-menu");
const siteHeader = document.querySelector(".site-header");

document.querySelectorAll(".hero-handwriting img").forEach((image) => {
  const showHandwriting = () => image.parentElement.classList.add("is-loaded");
  if (image.complete && image.naturalWidth) {
    showHandwriting();
  } else {
    image.addEventListener("load", showHandwriting, { once: true });
  }
});

function setMenu(open) {
  const wasOpen = body.classList.contains("menu-open");
  body.classList.toggle("menu-open", open);
  headerMenuButton.setAttribute("aria-expanded", String(open));
  siteMenu.setAttribute("aria-hidden", String(!open));
  siteMenu.inert = !open;

  if (open) {
    window.requestAnimationFrame(() => {
      siteMenu.querySelector("nav a")?.focus({ preventScroll: true });
    });
  } else if (wasOpen) {
    headerMenuButton.focus({ preventScroll: true });
  }
}

headerMenuButton.addEventListener("click", () => {
  setMenu(!body.classList.contains("menu-open"));
});

document.querySelectorAll("[data-menu-link]").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

const revealTargets = [
  ".section-head",
  ".education__grid",
  ".academic-card",
  ".experience__list > li",
  ".skills__grid article",
  ".portfolio__intro",
  ".portfolio-chapter",
  ".contact__top",
  ".contact h2",
  ".contact__mail",
];

document.querySelectorAll(revealTargets.join(",")).forEach((element, index) => {
  element.classList.add("reveal");
  element.style.transitionDelay = `${Math.min((index % 3) * 70, 140)}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

siteMenu.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;

  const focusable = Array.from(
    siteMenu.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])")
  ).filter((element) => element.getClientRects().length > 0);
  const first = focusable[0];
  const last = focusable.at(-1);

  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const portfolioData = {
  design: [
    { src: "./assets/portfolio/posters/poster-01.jpg", title: "海报设计 · 01", type: "Poster / Graphic design" },
    { src: "./assets/portfolio/posters/poster-02.jpg", title: "垃圾分类主题海报", type: "Poster / Information design" },
    { src: "./assets/portfolio/posters/poster-03.jpg", title: "摩罗丹主题海报", type: "Poster / Visual design" },
    ...Array.from({ length: 10 }, (_, index) => ({
      src: `./assets/portfolio/layout/layout-${String(index + 1).padStart(2, "0")}.jpg`,
      title: `版面设计 · ${String(index + 1).padStart(2, "0")}`,
      type: "Editorial / Layout",
    })),
    { src: "./assets/portfolio/layout/pdf-artand3-1.jpg", title: "Art and 3 · 第 1 页", type: "Editorial layout / PDF" },
    { src: "./assets/portfolio/layout/pdf-artand3-2.jpg", title: "Art and 3 · 第 2 页", type: "Editorial layout / PDF" },
    { src: "./assets/portfolio/layout/pdf-a2-a3-1.jpg", title: "A2 and A3 · 第一次", type: "Editorial layout / PDF" },
    { src: "./assets/portfolio/layout/pdf-a1-a4-1.jpg", title: "版面设计 A1 and A4 · 第 1 页", type: "Editorial layout / PDF" },
    { src: "./assets/portfolio/layout/pdf-a1-a4-2.jpg", title: "版面设计 A1 and A4 · 第 2 页", type: "Editorial layout / PDF" },
  ],
  certificates: [
    { src: "./assets/portfolio/certificates/certificate-thesis.jpg", title: "优秀毕业论文证书" },
    { src: "./assets/portfolio/certificates/certificate-conference.jpg", title: "论文入选证书" },
    { src: "./assets/portfolio/certificates/certificate-film-award.jpg", title: "学院奖纪录片证书" },
    { src: "./assets/portfolio/certificates/invitation-01.png", title: "电影史年会" },
    { src: "./assets/portfolio/certificates/invitation-02.png", title: "第十三届亚洲电影论坛" },
  ],
  "story-videos": [
    { src: "./assets/portfolio/videos/absolute-moment.mp4", poster: "./assets/portfolio/video-posters/absolute-moment-preview.webp", title: "微电影《绝对正确的时刻》", type: "Fiction film" },
    { src: "./assets/portfolio/videos/ordinary-longing.mp4", poster: "./assets/portfolio/video-posters/ordinary-longing-preview.webp", title: "纪录片《庸常热望》", type: "Documentary" },
    { src: "./assets/portfolio/videos/for-you.mp4", poster: "./assets/portfolio/video-posters/for-you-preview.webp", title: "给你", type: "Moving image" },
    { src: "./assets/portfolio/videos/jinsheng-timetable.mp4", poster: "./assets/portfolio/video-posters/jinsheng-timetable-preview.webp", title: "晋昇的时间表", type: "Moving image" },
  ],
  "criticism-videos": [
    { src: "./assets/portfolio/videos/black-mirror.mp4", poster: "./assets/portfolio/video-posters/black-mirror-preview.webp", title: "资本一步步让人陷入付费套娃陷阱《黑镜》S701.vol2", type: "Film criticism" },
    { id: "birth-room", src: "./assets/portfolio/videos/birth-room.mp4", poster: "./assets/portfolio/covers/birth-room-preview.webp", title: "不洁与禁忌，影视剧里的“产房戏”如何扭曲生育", type: "Film criticism" },
    { src: "./assets/portfolio/videos/adolescence.mp4", poster: "./assets/portfolio/video-posters/adolescence-preview.webp", title: "网络厌女文化，把十三岁男孩变成杀人犯《混沌少年时》", type: "Film criticism" },
    { src: "./assets/portfolio/videos/best-of-year.mp4", poster: "./assets/portfolio/covers/best-of-year-preview.webp", title: "不用废话，这就是年度最佳呀！", type: "Film criticism" },
    { id: "american-psycho", src: "./assets/portfolio/videos/american-psycho.mp4", poster: "./assets/portfolio/video-posters/american-psycho-preview.webp", title: "他们都患有同一种美国精神病《美国精神病人》&《珀尔》", type: "Film criticism" },
    { src: "./assets/portfolio/videos/japanese-horror.mp4", poster: "./assets/portfolio/covers/japanese-horror-preview.webp", title: "日本恐怖片不会放过任何一个躲进被窝的人", type: "Film criticism" },
    { id: "war-and-beauty", src: "./assets/portfolio/videos/war-and-beauty.mp4", poster: "./assets/portfolio/covers/war-and-beauty-preview.webp", title: "《金枝欲孽》的女性战场中，这个“失权”的男人却是核心？", type: "Film criticism" },
  ],
};

const portfolioCardsById = new Map();
const portfolioTypeLabels = {
  "Film criticism": "影视评论",
  Documentary: "纪录片",
  "Fiction film": "剧情片",
  "Moving image": "影像作品",
  "Poster / Graphic design": "海报 / 平面设计",
  "Poster / Information design": "海报 / 信息设计",
  "Poster / Visual design": "海报 / 视觉设计",
  "Editorial / Layout": "版面设计",
  "Editorial layout / PDF": "版面设计 / PDF",
};

const mediaDialog = document.querySelector(".media-dialog");
const mediaDialogVideo = mediaDialog.querySelector("video");
const mediaDialogImage = mediaDialog.querySelector("img");
const mediaDialogStatus = mediaDialog.querySelector(".media-dialog__status");
const mediaDialogTitle = mediaDialog.querySelector("[data-media-dialog-title]");
const mediaDialogType = mediaDialog.querySelector("[data-media-dialog-type]");
const mediaDialogNote = mediaDialog.querySelector("[data-media-dialog-note]");
const videoBaseURL = window.location.protocol === "file:" ||
  ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)
  ? document.baseURI
  : "https://shaohualee-1998.github.io/Portfolio/";
let mediaDialogTrigger = null;

function openMediaDialog(item, isVideo, trigger) {
  mediaDialogTrigger = trigger;
  body.classList.add("media-dialog-open");
  mediaDialogTitle.textContent = item.title;
  mediaDialogType.textContent = item.type ?? (isVideo ? "Film" : "Design");
  mediaDialogNote.textContent = isVideo
    ? "视频将在当前窗口播放，按 Esc 可关闭。"
    : "作品原图查看，按 Esc 可关闭。";
  mediaDialogStatus.textContent = "";
  mediaDialogVideo.hidden = !isVideo;
  mediaDialogImage.hidden = isVideo;

  if (isVideo) {
    mediaDialogImage.removeAttribute("src");
    mediaDialogVideo.poster = item.poster ?? "";
    mediaDialogVideo.src = new URL(item.src, videoBaseURL).href;
    mediaDialogVideo.load();
    mediaDialog.showModal();
    mediaDialogVideo.play().catch(() => {
      mediaDialogStatus.textContent = "点击播放器中央的播放按钮开始观看。";
    });
  } else {
    mediaDialogVideo.pause();
    mediaDialogVideo.removeAttribute("src");
    mediaDialogVideo.removeAttribute("poster");
    mediaDialogVideo.load();
    mediaDialogImage.src = item.src;
    mediaDialogImage.alt = item.title;
    mediaDialog.showModal();
  }

  window.requestAnimationFrame(() => {
    mediaDialog.querySelector("[data-media-dialog-close]")?.focus();
  });
}

function closeMediaDialog() {
  if (!mediaDialog.open) return;
  mediaDialog.close();
}

function createPortfolioFigure(item, isVideo = false) {
  const figure = document.createElement("figure");
  figure.className = isVideo ? "portfolio-card portfolio-video-card" : "portfolio-card portfolio-design-card";

  const media = document.createElement("div");
  media.className = "portfolio-card__media";

  const openButton = document.createElement("button");
  openButton.className = "portfolio-card__open";
  openButton.type = "button";
  openButton.setAttribute("aria-label", isVideo ? `播放视频：${item.title}` : `查看作品大图：${item.title}`);

  const image = document.createElement("img");
  image.alt = isVideo ? `${item.title}视频封面` : item.title;
  image.loading = "lazy";
  image.decoding = "async";
  image.src = isVideo ? item.poster : item.src;

  const action = document.createElement("span");
  action.className = "portfolio-card__action";
  action.innerHTML = isVideo
    ? "<span class=\"portfolio-card__play-icon\" aria-hidden=\"true\">▶</span><span>Play film</span>"
    : "<span class=\"portfolio-card__zoom-icon\" aria-hidden=\"true\">＋</span><span>View work</span>";

  openButton.append(image, action);
  openButton.addEventListener("click", () => openMediaDialog(item, isVideo, openButton));
  media.append(openButton);
  figure.append(media);

  const caption = document.createElement("figcaption");
  const title = document.createElement("span");
  title.textContent = item.title;
  caption.append(title);

  if (item.type) {
    const type = document.createElement("span");
    type.className = "portfolio-item__type";
    const localizedType = portfolioTypeLabels[item.type];
    type.textContent = localizedType ? `${localizedType} · ${item.type}` : item.type;
    caption.append(type);
  }

  figure.append(caption);
  if (item.id) {
    figure.dataset.portfolioId = item.id;
    portfolioCardsById.set(item.id, figure);
  }
  return figure;
}

mediaDialog.addEventListener("close", () => {
  body.classList.remove("media-dialog-open");
  mediaDialogVideo.pause();
  mediaDialogVideo.removeAttribute("src");
  mediaDialogVideo.removeAttribute("poster");
  mediaDialogVideo.load();
  mediaDialogImage.removeAttribute("src");
  mediaDialogStatus.textContent = "";
  mediaDialogTrigger?.focus({ preventScroll: true });
  mediaDialogTrigger = null;
});

mediaDialog.addEventListener("click", (event) => {
  if (event.target === mediaDialog) closeMediaDialog();
});

mediaDialog.querySelector("[data-media-dialog-close]").addEventListener("click", closeMediaDialog);

mediaDialogVideo.addEventListener("error", () => {
  mediaDialogStatus.textContent = "视频暂时无法加载，请稍后重试。";
});

Object.entries(portfolioData).forEach(([key, items]) => {
  const gallery = document.querySelector(`[data-gallery="${key}"]`);
  if (!gallery) return;

  if (key === "certificates") {
    items.forEach((item) => {
      const figure = document.createElement("figure");
      figure.className = "academic-record";

      const link = document.createElement("a");
      link.href = item.src;
      link.target = "_blank";
      link.rel = "noopener";

      const image = document.createElement("img");
      image.src = item.src;
      image.alt = item.title;
      image.loading = "lazy";
      link.append(image);

      const caption = document.createElement("figcaption");
      caption.textContent = item.title;
      figure.append(link, caption);
      gallery.append(figure);
    });
    return;
  }

  const isVideo = key.includes("videos");
  items.forEach((item) => gallery.append(createPortfolioFigure(item, isVideo)));
});

function setupPortfolioRail(rail) {
  const controls = document.createElement("div");
  controls.className = "portfolio-rail-controls";

  const previous = document.createElement("button");
  previous.type = "button";
  previous.className = "portfolio-rail-controls__button";
  previous.setAttribute("aria-label", "查看上一组作品");
  previous.textContent = "← Prev";

  const position = document.createElement("p");
  position.className = "portfolio-rail-controls__position";
  position.setAttribute("aria-live", "polite");

  const next = document.createElement("button");
  next.type = "button";
  next.className = "portfolio-rail-controls__button";
  next.setAttribute("aria-label", "查看下一组作品");
  next.textContent = "Next →";

  controls.append(previous, position, next);
  rail.after(controls);

  function getStep() {
    const firstCard = rail.querySelector(".portfolio-card");
    if (!firstCard) return rail.clientWidth * 0.8;
    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function updateControls() {
    const cards = Array.from(rail.querySelectorAll(".portfolio-card"));
    if (!cards.length) return;
    const step = getStep();
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const activeIndex = Math.min(cards.length - 1, Math.round(rail.scrollLeft / step));
    position.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    previous.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft >= maxScroll - 2;
    controls.classList.toggle("is-static", maxScroll <= 2);
  }

  previous.addEventListener("click", () => {
    rail.scrollBy({ left: -getStep(), behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  });

  next.addEventListener("click", () => {
    rail.scrollBy({ left: getStep(), behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  });

  rail.addEventListener("scroll", updateControls, { passive: true });
  rail.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    rail.scrollBy({
      left: event.key === "ArrowLeft" ? -getStep() : getStep(),
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  });
  window.addEventListener("resize", updateControls);
  window.requestAnimationFrame(updateControls);
}

document.querySelectorAll("[data-portfolio-track]").forEach(setupPortfolioRail);

const criticismWheel = document.querySelector("#criticism-wheel");

function setupCriticismWheel(wheel) {
  const cards = Array.from(wheel.querySelectorAll(".portfolio-card"));
  const toggle = document.querySelector(".criticism-wheel-toggle");
  const turn = Math.PI * 2;
  const step = turn / cards.length;
  let angle = Math.PI * 0.36;
  let pointerX = 0;
  let pointerY = 0;
  let yaw = 0;
  let pitch = 0;
  let spread = 0;
  let visible = false;
  let paused = false;
  let hoveredCard = false;
  let lastTime = 0;
  let frame = 0;

  function requestDraw() {
    if (!frame) frame = window.requestAnimationFrame(draw);
  }

  function draw(time) {
    frame = 0;
    if (prefersReducedMotion.matches) return;

    const rect = wheel.getBoundingClientRect();
    const elapsed = lastTime ? Math.min(time - lastTime, 32) : 0;
    const canAnimate = visible && !paused && !wheel.querySelector(":focus-visible") && !mediaDialog.open;
    lastTime = canAnimate ? time : 0;

    if (canAnimate) {
      if (!hoveredCard) angle = (angle + elapsed * 0.00019) % turn;
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      const ease = 1 - Math.exp(-elapsed / 140);
      spread += (progress - spread) * ease;
      yaw += (pointerX * 0.28 - yaw) * ease;
      pitch += (pointerY * 0.24 - pitch) * ease;
      requestDraw();
    }

    const size = rect.width;
    const radius = size * (0.285 + spread * 0.085);
    const diagonal = 0.23 + yaw * 0.24;
    const sinDiagonal = Math.sin(diagonal);
    const cosDiagonal = Math.cos(diagonal);
    wheel.style.perspective = `${size * (1.45 + spread * 0.6)}px`;
    cards.forEach((card, index) => {
      const position = angle + index * step;
      const across = Math.cos(position) * radius;
      const depth = Math.sin(position);
      const height = depth * rect.height * (0.19 + pitch * 0.35);
      const x = across * cosDiagonal - height * sinDiagonal;
      const y = across * sinDiagonal + height * cosDiagonal;
      const z = depth * size * 0.24 + across * yaw;
      card.style.setProperty("--wheel-position", `${x}px, ${y}px, ${z}px`);
      card.style.zIndex = String(Math.round(z + size));
    });
  }

  function updateMotion() {
    const reduced = prefersReducedMotion.matches;
    wheel.classList.toggle("is-animated", !reduced);
    toggle.hidden = reduced;
    lastTime = 0;
    requestDraw();
  }

  function setPaused(value) {
    paused = value;
    toggle.textContent = paused ? "继续轮盘" : "暂停轮盘";
    requestDraw();
  }

  toggle.addEventListener("click", () => setPaused(!paused));
  wheel.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const rect = wheel.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / rect.width * 2 - 1;
    pointerY = (event.clientY - rect.top) / rect.height * 2 - 1;
    hoveredCard = Boolean(event.target.closest(".portfolio-card"));
    requestDraw();
  });
  wheel.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
    hoveredCard = false;
    requestDraw();
  });
  wheel.addEventListener("focusin", requestDraw);
  wheel.addEventListener("focusout", requestDraw);
  mediaDialog.addEventListener("close", requestDraw);
  window.addEventListener("resize", requestDraw);
  prefersReducedMotion.addEventListener("change", updateMotion);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    requestDraw();
  });
  observer.observe(wheel);
  updateMotion();

  return (card) => {
    const reduced = prefersReducedMotion.matches;
    if (!reduced) {
      angle = Math.PI / 2 - cards.indexOf(card) * step;
      setPaused(true);
    }
    (reduced ? card : wheel).scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "center" });
    card.querySelector("button").focus({ preventScroll: true });
  };
}

const showCriticismCard = setupCriticismWheel(criticismWheel);

document.querySelectorAll("[data-work-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const card = portfolioCardsById.get(link.dataset.workLink);
    if (!card) return;

    if (criticismWheel.contains(card)) showCriticismCard(card);
    else card.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
    card.classList.add("is-highlighted");
    window.setTimeout(() => card.classList.remove("is-highlighted"), 1800);
  });
});

document.querySelectorAll("[data-portfolio-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(`#${button.dataset.portfolioJump}`);
    setMenu(false);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const mediaPreview = document.querySelector(".experience-media-preview");
const mediaPreviewImage = mediaPreview.querySelector("img");
const mediaPreviewCaption = mediaPreview.querySelector("p");
const hoverPointer = window.matchMedia("(pointer: fine)");

function positionMediaPreview(event) {
  const previewWidth = mediaPreview.offsetWidth || 330;
  const previewHeight = mediaPreview.offsetHeight || 230;
  const placeRight = event.clientX < window.innerWidth * 0.55;
  const x = placeRight
    ? Math.min(window.innerWidth - previewWidth / 2 - 18, event.clientX + previewWidth * 0.62)
    : Math.max(previewWidth / 2 + 18, event.clientX - previewWidth * 0.62);
  const y = Math.max(
    previewHeight / 2 + 18,
    Math.min(window.innerHeight - previewHeight / 2 - 18, event.clientY - previewHeight * 0.42)
  );

  mediaPreview.style.left = `${x}px`;
  mediaPreview.style.top = `${y}px`;
}

document.querySelectorAll("[data-media-preview]").forEach((item) => {
  item.addEventListener("pointerenter", (event) => {
    if (!hoverPointer.matches || window.innerWidth < 900) return;
    mediaPreviewImage.src = item.dataset.mediaPreview;
    mediaPreviewImage.alt = item.dataset.mediaCaption ?? "";
    mediaPreviewCaption.textContent = item.dataset.mediaCaption ?? "";
    mediaPreview.classList.add("is-visible");
    positionMediaPreview(event);
  });
  item.addEventListener("pointermove", positionMediaPreview);
  item.addEventListener("pointerleave", () => {
    mediaPreview.classList.remove("is-visible");
  });
});

window.addEventListener("scroll", () => {
  mediaPreview.classList.remove("is-visible");
});

const educationSlides = Array.from(
  document.querySelectorAll("[data-education-slides] img")
);
const educationDotsContainer = document.querySelector("[data-education-dots]");
const educationDots = educationSlides.map((_, index) => {
  const dot = document.createElement("span");
  if (index === 0) dot.classList.add("is-active");
  educationDotsContainer.append(dot);
  return dot;
});
const educationPortrait = document.querySelector(".education__portrait");
let educationSlideIndex = 0;
let educationTimer = null;
let educationInView = false;

function showEducationSlide(index) {
  educationSlideIndex = (index + educationSlides.length) % educationSlides.length;
  educationSlides.forEach((image, imageIndex) => {
    image.classList.toggle("is-active", imageIndex === educationSlideIndex);
  });
  educationDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === educationSlideIndex);
  });
}

function startEducationSlideshow() {
  if (educationTimer || prefersReducedMotion.matches || document.hidden) return;
  educationTimer = window.setInterval(() => {
    showEducationSlide(educationSlideIndex + 1);
  }, 4800);
}

function stopEducationSlideshow() {
  if (!educationTimer) return;
  window.clearInterval(educationTimer);
  educationTimer = null;
}

const educationSlideObserver = new IntersectionObserver(
  ([entry]) => {
    educationInView = entry.isIntersecting;
    if (entry.isIntersecting) startEducationSlideshow();
    else stopEducationSlideshow();
  },
  { threshold: 0.28 }
);

educationSlideObserver.observe(educationPortrait);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopEducationSlideshow();
  else if (educationInView) startEducationSlideshow();
});

const hero = document.querySelector(".hero");
const collage = hero.querySelector(".hero-collage");
const paperSequence = hero.closest(".paper-sequence");
const paperSpread = paperSequence.querySelector(".paper-spread");
const archiveHeader = document.querySelector(".site-header");

if (window.location.protocol === "file:") {
  const localDownload = document.createElement("script");
  localDownload.src = "./assets/portfolio/pdfs/shaohua-lee-resume-download.js";
  document.head.append(localDownload);
}

const paperSources = Array.from(hero.querySelectorAll("[data-paper-source]"));
const travellingPapers = paperSources.map((source, index) => {
  const sheet = paperSpread.querySelector(`[data-paper-sheet="${source.dataset.paperSource}"]`);
  const style = getComputedStyle(sheet);
  return {
    source,
    sheet,
    slot: sheet.parentElement,
    startAngle: Number.parseFloat(style.getPropertyValue("--cover-angle")),
    endAngle: Number.parseFloat(style.getPropertyValue("--spread-angle")),
    delay: index * 0.08,
  };
});
let collageFrame = 0;
let pointerX = 0;
let pointerY = 0;

function updatePaperSpread(heroRect) {
  if (prefersReducedMotion.matches) {
    paperSequence.classList.remove("is-travelling", "has-landed");
    return;
  }

  const viewport = window.innerHeight;
  const departure = Math.min(heroRect.height * 0.33, viewport * 0.36);
  const arrival = heroRect.height - archiveHeader.offsetHeight - 18;
  const scroll = (-heroRect.top - departure) / (arrival - departure);
  if (scroll >= 1 && paperSequence.classList.contains("has-landed")) return;

  const cover = paperSources[0].parentElement.getBoundingClientRect();
  travellingPapers.forEach(({ source, sheet, slot, startAngle, endAngle, delay }) => {
    const progress = Math.max(0, Math.min(1, (scroll - delay) / (1 - delay)));
    const eased = progress * progress * (3 - 2 * progress);
    const target = slot.getBoundingClientRect();
    const remaining = 1 - eased;
    const initialScale = source.offsetWidth / slot.offsetWidth;

    sheet.style.setProperty("--paper-x", `${(cover.left + source.offsetLeft - target.left) * remaining}px`);
    sheet.style.setProperty("--paper-y", `${(cover.top + source.offsetTop - target.top - sheet.offsetTop) * remaining}px`);
    sheet.style.setProperty("--paper-scale", String(1 + (initialScale - 1) * remaining));
    sheet.style.setProperty("--paper-angle", `${endAngle + (startAngle - endAngle) * remaining}deg`);
  });

  paperSequence.classList.add("is-travelling");
  paperSequence.classList.toggle("has-landed", scroll >= 1);
}

function updateCollage() {
  collageFrame = 0;
  const rect = hero.getBoundingClientRect();
  const scroll = Math.max(0, Math.min(1, -rect.top / rect.height));
  const motion = prefersReducedMotion.matches ? 0 : 1;
  collage.style.setProperty("--collage-scroll", String(scroll * motion));
  collage.style.setProperty("--collage-x", String(pointerX * motion));
  collage.style.setProperty("--collage-y", String(pointerY * motion));
  updatePaperSpread(rect);
}

function requestCollageUpdate() {
  if (!collageFrame) collageFrame = window.requestAnimationFrame(updateCollage);
}

collage.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || prefersReducedMotion.matches) return;
  const rect = collage.getBoundingClientRect();
  pointerX = (event.clientX - rect.left) / rect.width - 0.5;
  pointerY = (event.clientY - rect.top) / rect.height - 0.5;
  requestCollageUpdate();
});

collage.addEventListener("pointerleave", () => {
  pointerX = 0;
  pointerY = 0;
  requestCollageUpdate();
});

window.addEventListener("scroll", () => {
  requestCollageUpdate();
}, { passive: true });
window.addEventListener("resize", requestCollageUpdate);
prefersReducedMotion.addEventListener("change", requestCollageUpdate);
requestCollageUpdate();
