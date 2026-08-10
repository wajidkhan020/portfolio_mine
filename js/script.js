/* =========================================================
   Wajid Ali — AI Engineer Portfolio
   script.js
   ========================================================= */

/* ---------------------------------------------------------
   PROJECT DATA
   Add a new project by adding another object to this array —
   nothing else in the page needs to change.

   Fields:
     title        (string)  required
     description  (string)  required
     image        (string)  path to image, required
     technologies (array of strings) required
     category     (string)  required, shown as a small tag on the image
     projectUrl   (string)  live project link, or "#" if not available yet
     githubUrl    (string)  GitHub repo link, or null to hide the GitHub button
--------------------------------------------------------- */
const PROJECTS = [
  {
    title: "Heart Disease Predictor",
    description:
      "An AI/ML project that predicts the likelihood of heart disease from patient health data, using classification models trained and evaluated on real clinical features.",
    image: "assets/images/heart-disease.svg",
    technologies: ["Python", "Scikit-learn", "Pandas"],
    category: "Machine Learning",
    projectUrl: "#",
    githubUrl: null,
  },
  {
    title: "Cybersecurity Toolkit",
    description:
      "A toolkit of practical cybersecurity utilities built to help identify and address common security gaps in systems and applications.",
    image: "assets/images/cybersecurity.svg",
    technologies: ["Python"],
    category: "Cybersecurity",
    projectUrl: "#",
    githubUrl: null,
  },
];

/* ---------------------------------------------------------
   RENDER PROJECT CARDS
--------------------------------------------------------- */
function renderProjects() {
  const grid = document.getElementById("projectGrid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project, i) => {
    const techTags = project.technologies
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join("");

    const isPlaceholderUrl = !project.projectUrl || project.projectUrl === "#";
    const viewBtn = isPlaceholderUrl
      ? `<a href="#" class="btn btn-ghost" aria-disabled="true" title="Link coming soon" onclick="return false;">View Project</a>`
      : `<a href="${project.projectUrl}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">View Project</a>`;

    const githubBtn = project.githubUrl
      ? `<a href="${project.githubUrl}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : "";

    return `
      <article class="project-card reveal" style="--i:${i}">
        <div class="project-image-wrap">
          <img src="${project.image}" alt="${project.title} preview" loading="lazy" />
          <span class="project-category">${project.category}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="tech-tags">${techTags}</div>
          <div class="project-actions">
            ${viewBtn}
            ${githubBtn}
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Newly injected cards need to be observed for the reveal animation
  document.querySelectorAll("#projectGrid .reveal").forEach((el) => revealObserver.observe(el));
}

/* ---------------------------------------------------------
   NAVIGATION — sticky background, mobile menu, scroll spy
--------------------------------------------------------- */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

navLinks.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

// Scroll spy: highlight the nav link for the section currently in view
const sections = document.querySelectorAll("main section[id]");
const navLinkMap = new Map(
  Array.from(document.querySelectorAll(".nav-link")).map((link) => [link.dataset.nav, link])
);

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinkMap.forEach((link) => link.classList.remove("active"));
        const activeLink = navLinkMap.get(entry.target.id);
        if (activeLink) activeLink.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
);
sections.forEach((section) => spyObserver.observe(section));

/* ---------------------------------------------------------
   SCROLL REVEAL — fade/slide elements into view once
--------------------------------------------------------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------------------------------------------------------
   HERO CANVAS — subtle neural-network particle field
--------------------------------------------------------- */
function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  let width, height, nodes;
  let mouse = { x: null, y: null };

  const NODE_COUNT_DENSITY = 16000; // px^2 per node — tuned for a light, uncluttered field
  const LINK_DISTANCE = 130;
  const MOUSE_RADIUS = 150;

  function resize() {
    width = canvas.width = canvas.offsetWidth * devicePixelRatio;
    height = canvas.height = canvas.offsetHeight * devicePixelRatio;
    canvas.style.width = canvas.offsetWidth + "px";
    const count = Math.min(90, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / NODE_COUNT_DENSITY));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    nodes.forEach((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DISTANCE * devicePixelRatio) {
          const opacity = (1 - dist / (LINK_DISTANCE * devicePixelRatio)) * 0.35;
          ctx.strokeStyle = `rgba(79, 141, 255, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      if (mouse.x !== null) {
        const dx = nodes[i].x - mouse.x;
        const dy = nodes[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_RADIUS * devicePixelRatio) {
          const opacity = (1 - dist / (MOUSE_RADIUS * devicePixelRatio)) * 0.5;
          ctx.strokeStyle = `rgba(61, 219, 255, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "rgba(238, 241, 245, 0.5)";
      ctx.beginPath();
      ctx.arc(nodes[i].x, nodes[i].y, 1.6 * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReducedMotion) requestAnimationFrame(step);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  canvas.parentElement.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - rect.left) * devicePixelRatio;
    mouse.y = (e.clientY - rect.top) * devicePixelRatio;
  });
  canvas.parentElement.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Draw a single static frame for reduced-motion users, otherwise animate
  step();
}

/* ---------------------------------------------------------
   INIT
--------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initHeroCanvas();
});
