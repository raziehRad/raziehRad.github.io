"use strict";

function createElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function appendTechnologies(list, technologies) {
  technologies.forEach(technology => list.append(createElement("li", "", technology)));
}

function createExternalProjectLink(url, label) {
  const link = createElement("a", "button secondary", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createProjectIcon(project, assetPrefix) {
  const icon = createElement("img", "project-icon");
  icon.alt = `${project.title} game icon`;
  icon.width = 144;
  icon.height = 144;
  icon.addEventListener("error", () => icon.remove(), { once: true });
  icon.src = assetPrefix + project.icon;
  return icon;
}

function renderProjectGallery(project, detail, assetPrefix) {
  const gallery = detail.querySelector("[data-project-gallery]");
  if (!project.screenshots.length) {
    gallery.replaceWith(createElement("p", "placeholder", "Gameplay screenshots are not available yet."));
    return;
  }

  const dialog = detail.querySelector("dialog");
  const preview = createElement("img");
  project.screenshots.forEach(screenshot => {
    const link = createElement("a", "gallery-link");
    link.href = assetPrefix + screenshot.path;
    const thumbnail = createElement("img");
    thumbnail.src = link.href;
    thumbnail.alt = screenshot.alt;
    thumbnail.loading = "lazy";
    link.setAttribute("aria-label", `Preview: ${screenshot.alt}`);
    link.append(thumbnail);
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (typeof dialog.showModal !== "function") return;
      event.preventDefault();
      preview.src = link.href;
      preview.alt = screenshot.alt;
      dialog.append(preview);
      dialog.showModal();
    });
    gallery.append(link);
  });
}

function renderProjects() {
  const list = document.querySelector("[data-project-list]");
  if (list) {
    portfolioProjects.filter(project => project.featured).forEach(project => {
      const card = createElement("article", "project-card");
      const link = createElement("a", "project-link");
      link.href = `projects/${project.slug}/`;
      const media = createElement("div", "project-media");
      if (project.icon) media.append(createProjectIcon(project, ""));
      const copy = createElement("div", "project-copy");
      const title = createElement("h3", "", project.title);
      title.id = `card-${project.slug}`;
      const action = createElement("span", "project-cta", "View Project");
      action.id = `action-${project.slug}`;
      link.setAttribute("aria-labelledby", `${action.id} ${title.id}`);
      copy.append(createElement("p", "eyebrow", project.category), title,
        createElement("p", "", project.summary), action);
      if (project.icon) link.append(media);
      link.append(copy);
      card.append(link);
      if (project.storeUrl) {
        const download = createElement("div", "project-download");
        download.append(createExternalProjectLink(project.storeUrl, project.storeLabel || "View Store Page"));
        card.append(download);
      }
      list.append(card);
    });
  }

  const detail = document.querySelector("[data-project-detail]");
  if (!detail) return;

  const project = portfolioProjects.find(entry => entry.slug === detail.dataset.projectDetail);
  if (!project) return;

  const assetPrefix = "../../";
  if (project.icon) detail.querySelector("[data-project-icon]").append(createProjectIcon(project, assetPrefix));
  detail.querySelector("[data-project-title]").textContent = project.title;
  detail.querySelector("[data-project-overview]").textContent = project.overview;
  detail.querySelector("[data-project-category]").textContent = project.category;
  for (const key of ["platform", "role", "status", "version"]) {
    if (!project[key]) continue;
    const fact = createElement("div");
    fact.append(createElement("dt", "", key[0].toUpperCase() + key.slice(1)),
      createElement("dd", "", project[key]));
    detail.querySelector("[data-project-facts]").append(fact);
  }
  for (const key of ["gameplay", "implementation", "technologies"]) {
    appendTechnologies(detail.querySelector(`[data-project-${key}]`), project[key]);
  }
  const actions = detail.querySelector("[data-project-actions]");
  const destinations = [
    [project.githubUrl, "View Source Code"],
    [project.storeUrl, project.storeLabel || "View Store Page"],
    [project.playUrl, "Play Game"],
    [project.videoUrl, "Watch Gameplay"]
  ];
  for (const [url, label] of destinations) {
    if (!url) continue;
    actions.append(createExternalProjectLink(url, label));
  }
  renderProjectGallery(project, detail, assetPrefix);
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  if (!toggle) return;

  const navigation = toggle.closest("nav");
  const links = document.getElementById(toggle.getAttribute("aria-controls"));
  const mobile = matchMedia("(max-width: 44rem)");

  function updateMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    links.hidden = mobile.matches && !open;
  }

  function syncLayout() {
    toggle.hidden = !mobile.matches;
    updateMenu(false);
  }

  toggle.addEventListener("click", () => updateMenu(links.hidden));
  links.addEventListener("click", event => {
    if (mobile.matches && event.target.closest("a")) {
      const target = document.getElementById(event.target.closest("a").hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      updateMenu(false);
    }
  });
  navigation.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      updateMenu(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", syncLayout);
  navigation.classList.add("is-enhanced");
  syncLayout();
}

function typeTitle(reducedMotion) {
  const title = document.querySelector("[data-typing]");
  if (!title || reducedMotion.matches) return;

  const fullTitle = title.textContent;
  let length = 1;
  title.textContent = fullTitle.slice(0, length);

  const timer = setInterval(() => {
    length = reducedMotion.matches ? fullTitle.length : length + 1;
    title.textContent = fullTitle.slice(0, length);
    if (length === fullTitle.length) clearInterval(timer);
  }, 55);
}

function setupScrollReveals(reducedMotion) {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("reveal-pending");
      observer.unobserve(entry.target);
    });
  });

  document.querySelectorAll("[data-reveal]").forEach(section => {
    if (section.getBoundingClientRect().top < window.innerHeight) return;
    section.classList.add("reveal-pending");
    observer.observe(section);
  });
}

function setupParticles(reducedMotion) {
  const canvas = document.querySelector(".particles");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const particles = Array.from({ length: 42 }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    speed: 4 + Math.random() * 9,
    radius: .65 + Math.random() * 1.4,
    color: index % 3 === 0 ? "#22D3EE" : "#8B5CF6"
  }));
  let width = 0;
  let height = 0;
  let frame = 0;
  let previousTime = 0;
  let animatedTime = 0;
  let visible = true;

  function paint(elapsed) {
    context.clearRect(0, 0, width, height);
    context.globalAlpha = .45;

    particles.forEach(particle => {
      particle.y = (particle.y + 1 - elapsed * particle.speed / Math.max(height, 1)) % 1;
      context.beginPath();
      context.arc(particle.x * width, particle.y * height, particle.radius, 0, Math.PI * 2);
      context.fillStyle = particle.color;
      context.fill();
    });

  }

  function draw(time) {
    const elapsed = previousTime ? (time - previousTime) / 1000 : 0;
    previousTime = time;
    animatedTime += elapsed;
    paint(Math.min(elapsed, .05));
    if (animatedTime < 4.8) frame = requestAnimationFrame(draw);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    previousTime = 0;
    if (visible && !document.hidden && !reducedMotion.matches && animatedTime < 4.8) {
      frame = requestAnimationFrame(draw);
    } else if (reducedMotion.matches) {
      context.clearRect(0, 0, width, height);
    } else if (animatedTime >= 4.8) {
      paint(0);
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    if (!reducedMotion.matches && animatedTime >= 4.8) paint(0);
  }

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    }).observe(canvas);
  }
  reducedMotion.addEventListener("change", syncAnimation);
  document.addEventListener("visibilitychange", syncAnimation);
  resize();
  syncAnimation();
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
renderProjects();
setupNavigation();
typeTitle(reducedMotion);
setupScrollReveals(reducedMotion);
setupParticles(reducedMotion);
