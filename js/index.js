"use strict";


const skillCategories = [
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "React", iconClass: "fab fa-react", colorClass: "skill-react" },
      { name: "Next.js", iconClass: "fas fa-n", colorClass: "skill-next" },
      {
        name: "Redux",
        iconClass: "fas fa-layer-group",
        colorClass: "skill-redux",
      },
      {
        name: "Tanstack Query",
        iconClass: "fas fa-database",
        colorClass: "skill-tanstack",
      },
      {
        name: "Axios",
        iconClass: "fas fa-exchange-alt",
        colorClass: "skill-axios",
      },
      {
        name: "React Hook Form",
        iconClass: "fas fa-list-check",
        colorClass: "skill-rhf",
      },
      {
        name: "Zod",
        iconClass: "fas fa-check-double",
        colorClass: "skill-zod",
      },
      {
        name: "React Toastify",
        iconClass: "fas fa-bell",
        colorClass: "skill-toast",
      },
      {
        name: "Formik",
        iconClass: "fas fa-keyboard",
        colorClass: "skill-formik",
      },
      {
        name: "Hero UI",
        iconClass: "fas fa-star",
        colorClass: "skill-hero",
      },
      {
        name: "Shadcn/ui",
        iconClass: "fas fa-cube",
        colorClass: "skill-shadcn",
      },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "HTML5", iconClass: "fab fa-html5", colorClass: "skill-html" },
      { name: "CSS3", iconClass: "fab fa-css3-alt", colorClass: "skill-css" },
      {
        name: "JavaScript (ES6+)",
        iconClass: "fab fa-js-square",
        colorClass: "skill-js",
      },
      { name: "TypeScript", iconClass: "fas fa-code", colorClass: "skill-ts" },
    ],
  },
  {
    category: "Styling & UI",
    skills: [
      {
        name: "Bootstrap",
        iconClass: "fab fa-bootstrap",
        colorClass: "skill-boot",
      },
      {
        name: "Tailwind CSS",
        iconClass: "fas fa-wind",
        colorClass: "skill-tw",
      },
      {
        name: "Font Awesome",
        iconClass: "fab fa-font-awesome",
        colorClass: "skill-fa",
      },
      {
        name: "UI/UX Implementation",
        iconClass: "fas fa-paint-brush",
        colorClass: "skill-ux",
      },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      {
        name: "Git & GitHub",
        iconClass: "fab fa-git-alt",
        colorClass: "skill-git",
      },
      { name: "npm", iconClass: "fab fa-npm", colorClass: "skill-npm" },
      {
        name: "Vercel",
        iconClass: "fas fa-caret-up",
        colorClass: "skill-vercel",
      },
    ],
  },
  {
    category: "Concepts",
    skills: [
      {
        name: "React Hooks",
        iconClass: "fab fa-react",
        colorClass: "skill-hooks",
      },
      {
        name: "State Management",
        iconClass: "fas fa-diagram-project",
        colorClass: "skill-state",
      },
      {
        name: "Component Architecture",
        iconClass: "fas fa-cubes",
        colorClass: "skill-arch",
      },
      {
        name: "API Integration",
        iconClass: "fas fa-exchange-alt",
        colorClass: "skill-api",
      },
      {
        name: "Responsive Design",
        iconClass: "fas fa-mobile-screen-button",
        colorClass: "skill-resp",
      },
      {
        name: "Authentication",
        iconClass: "fas fa-shield-halved",
        colorClass: "skill-auth",
      },
      {
        name: "RESTful APIs",
        iconClass: "fas fa-network-wired",
        colorClass: "skill-rest",
      },

      { name: "Proxy", iconClass: "fas fa-server", colorClass: "skill-proxy" },
      {
        name: "Font Optimization",
        iconClass: "fas fa-font",
        colorClass: "skill-fontopt",
      },
    ],
  },
  {
    category: "Soft Skills",
    skills: [
      {
        name: "Teamwork",
        iconClass: "fas fa-users",
        colorClass: "skill-teamwork",
      },
      {
        name: "Problem Solving",
        iconClass: "fas fa-lightbulb",
        colorClass: "skill-problem",
      },
      {
        name: "Time Management",
        iconClass: "fas fa-clock",
        colorClass: "skill-time",
      },
      {
        name: "Adaptability",
        iconClass: "fas fa-sync-alt",
        colorClass: "skill-adapt",
      },
      {
        name: "Communication",
        iconClass: "fas fa-comments",
        colorClass: "skill-comm",
      },
    ],
  },
];

const projects = [
  {
    title: "FreshCart <br> E-commerce with Next.js",
    desc: "Full-featured e-commerce app with product browsing, cart, wishlist, checkout, and payment integration.",
    tech: "Next.js, React, JavaScript (ES6+), Proxy, Redux Toolkit, State Management, Responsive Design, API Integration",
    link: "https://fresh-cart-iota-nine.vercel.app/",
    image: "./images/fresh-cart-img.png",
  },
  {
    title: "Grocery Plus <br> E-commerce with Next.js",
    desc: "E-commerce shopping cart app with product browsing, cart management, and checkout.",
    tech: "Next.js, React, TypeScript, Redux Toolkit, State Management, Responsive Design, API Integration",
    link: "https://grocery-plus-next.vercel.app/",
    image: "./images/Grocery-img.png",
  },
  {
    title: "EliteSync Fitness App with React",
    desc: "Fitness platform where users book personal trainers, manage subscriptions, and track workout progress.",
    tech: "React, TypeScript, Tailwind, Redux Toolkit, TanStack Query, Axios, React Hook Form, Zod, Radix UI / shadcn, API Integration, Responsive Design",
    link: "https://elite-sync-fittness.vercel.app",
    image: "./images/fitness.png",
  },
  {
    title: "Netflix Clone with React",
    desc: "Interactive Netflix-style streaming platform clone built with React, featuring movie browsing, search, and responsive design.",
    tech: "React, JavaScript (ES6+), API Integration, Formik, Yup, Responsive Design",
    link: "https://netflix-5cj2q3ekl-amr-el-rashidys-projects.vercel.app/",
    image: "./images/netflix-clone-img.png",
  },
  {
    title: "Yummy Meals API",
    desc: "Interactive meals website powered by TheMealDB API with search, categories, and meal details.",
    tech: "JavaScript, HTML, CSS, API Integration",
    link: "https://amr-mohamed665.github.io/Yummy/",
    image: "./images/yummy-app-img.png",
  },
  {
    title: "Weather Forecast API",
    desc: "Real-time weather app integrating WeatherAPI for accurate location-based forecasts.",
    tech: "JavaScript, HTML, CSS, WeatherAPI",
    link: "https://amr-mohamed665.github.io/weather-assignment/",
    image: "./images/weatherapp-img.png",
  },
  {
    title: "Movie Discovery App with React",
    desc: "Interactive movie search and discovery application built with React, featuring movie details, ratings, and real-time API integration.",
    tech: "React, JavaScript (ES6+), API Integration, Responsive Design",
    link: "https://movie-app-35w3mq4qm-amr-el-rashidys-projects.vercel.app/",
    image: "./images/movie-app-img.png",
  },
  {
    title: "Random Quote Generator",
    desc: "Elegant quote generator with animation, built using vanilla HTML, CSS and JavaScript.",
    tech: "HTML, CSS, JavaScript, Vanilla JS",
    link: "https://amr-mohamed665.github.io/RANDOM-QUOTE/",
    image: "./images/qoute-img.png",
  },
  {
    title: "Mealify",
    desc: "Responsive restaurant website with Bootstrap, smooth scrolling and mobile-friendly layout.",
    tech: "HTML, CSS, Bootstrap, Responsive Design",
    link: "https://amr-mohamed665.github.io/Mealify/",
    image: "./images/mealify-img.png",
  },
  {
    title: "DANIELS",
    desc: "Creative portfolio template showcasing advanced CSS and Bootstrap grid techniques.",
    tech: "HTML, CSS, Bootstrap, Grid Layout",
    link: "https://amr-mohamed665.github.io/DANIELS/",
    image: "./images/DANIELS-img.png",
  },
  {
    title: "DevFolio",
    desc: "Developer portfolio template leveraging Bootstrap for a modern, professional appearance.",
    tech: "HTML, CSS, Bootstrap, JavaScript",
    link: "https://amr-mohamed665.github.io/DevFolio/",
    image: "./images/devfolio-img.png",
  },
  {
    title: "Fokir",
    desc: "Clean and minimal responsive portfolio template built with pure HTML & CSS.",
    tech: "HTML, CSS, Responsive Design",
    link: "https://amr-mohamed665.github.io/fokir/",
    image: "./images/fokir-img.png",
  },
];


function renderSkills() {
  const container = document.getElementById("skillsContainer");
  if (!container) return;

  container.innerHTML = skillCategories
    .map(
      (cat, catIdx) => `
      <div class="skill-category fade-up">
        <h3 class="category-title">${cat.category}</h3>
        <ul class="skills-grid">
          ${cat.skills
          .map(
            (s, i) => `
            <li class="skill-item">
              <span class="skill-icon ${s.colorClass}">
                <i class="${s.iconClass}"></i>
              </span>
              ${s.name}
            </li>
          `,
          )
          .join("")}
        </ul>
      </div>
    `,
    )
    .join("");
}

function renderSkillsMarquee() {
  const stack = document.getElementById("skillsStack");
  if (!stack) return;

  // Use all skills except Soft Skills in a single row
  const allSkills = skillCategories
    .filter((cat) => cat.category !== "Soft Skills")
    .flatMap((cat) => cat.skills);

  // Get color from CSS variable based on colorClass
  const getSkillColor = (colorClass) => {
    const colorMap = {
      "skill-html": "#ff3c00",
      "skill-css": "#0084ff",
      "skill-js": "#fff01f",
      "skill-react": "#00f2ff",
      "skill-ts": "#3178c6",
      "skill-next": "var(--white)",
      "skill-redux": "#bc00ff",
      "skill-boot": "#9d00ff",
      "skill-tw": "#00e1ff",
      "skill-api": "#39ff14",
      "skill-resp": "#ff9d00",
      "skill-git": "#ff3c00",
      "skill-npm": "#ff0055",
      "skill-auth": "#bc00ff",
      "skill-tanstack": "#ff0055",
      "skill-hooks": "#00d4ff",
      "skill-state": "#ff00ff",
      "skill-arch": "#39ff14",
      "skill-vercel": "var(--white)",
      "skill-rest": "#00ffcc",
      "skill-proxy": "#fff01f",
      "skill-axios": "#5a29e4",
      "skill-rhf": "#ec5990",
      "skill-zod": "#3e67b1",
      "skill-toast": "#f1c40f",
      "skill-fa": "#339af0",
      "skill-fontopt": "#2ecc71",
      "skill-formik": "#00ffcc",
      "skill-hero": "#ff6b35",
      "skill-shadcn": "#8b5cf6",
      "skill-ux": "#06b6d4",
      "skill-restful": "#10b981",
      "skill-teamwork": "#3b82f6",
      "skill-problem": "#f59e0b",
      "skill-time": "#ef4444",
      "skill-adapt": "#8b5cf6",
      "skill-comm": "#10b981",
    };
    return colorMap[colorClass] || "#00f2ff";
  };

  // Use all skills in a single row

  stack.innerHTML = `
    <div class="skills-marquee">
      <div class="skills-marquee-track">
        ${allSkills.map((skill) => {
    const color = getSkillColor(skill.colorClass);
    return `
            <div class="skill-pill" style="--skill-color: ${color};">
              <i class="${skill.iconClass}"></i>
              <span>${skill.name}</span>
            </div>
          `;
  }).join('')}
      </div>
    </div>
  `;

  // Duplicate track content for seamless infinite scroll
  document.querySelectorAll('.skills-marquee').forEach((marquee) => {
    const track = marquee.querySelector('.skills-marquee-track');
    if (track) track.innerHTML += track.innerHTML;
  });
}


function renderProjectsCarousel() {
  const container = document.getElementById("projectsCarousel");
  if (!container) return;

  container.innerHTML = `
    <div class="projects-carousel fade-up">
      <div class="projects-carousel__frame">
        <button class="projects-carousel__nav projects-carousel__nav--prev" id="projectsPrev" aria-label="Previous project">
          <i class="fas fa-arrow-left"></i>
        </button>

        <div class="projects-carousel__viewport">
          <div class="projects-carousel__track" id="projectsTrack">
            ${projects
      .map(
        (p, i) => `
              <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="project-card--carousel" data-project-slide="${i}">
                <img class="project-card__image" src="${p.image}" alt="${p.title}" loading="lazy" />
                <div class="project-card__overlay">
                  <div class="project-card__panel">
                    <span class="project-number">Project ${i + 1}</span>
                    <h3 class="project-title">${p.title}</h3>
                    <p class="project-tech"><strong>Tech Stack:</strong> ${p.tech}</p>
                  </div>
                  <div class="project-actions">
                    <span class="btn btn-primary btn-sm">
                      View Live <i class="fas fa-external-link-alt"></i>
                    </span>
                  </div>
                </div>
              </a>
            `,
      )
      .join("")}
          </div>
        </div>

        <button class="projects-carousel__nav projects-carousel__nav--next" id="projectsNext" aria-label="Next project">
          <i class="fas fa-arrow-right"></i>
        </button>
      </div>

      <div class="projects-carousel__dots" id="projectsDots">
        ${projects.map((_, i) => `<button class="projects-carousel__dot ${i === 0 ? "is-active" : ""}" data-dot="${i}" aria-label="Go to project ${i + 1}"></button>`).join("")}
      </div>
    </div>
  `;

  setupCarousel();
}

function renderProjectsGrid() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (p, i) => `
      <a class="project-card" href="${p.link}" target="_blank" rel="noopener noreferrer" role="listitem">
        <span class="project-number">Project ${i + 1}</span>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <p class="project-tech"><strong>Tech Stack:</strong> ${p.tech}</p>
        <span class="project-link" id="project-link-${i + 1}">
          View Live <i class="fas fa-arrow-right"></i>
        </span>
      </a>
    `,
    )
    .join("");
}

function setupCarousel() {
  const track = document.getElementById("projectsTrack");
  const prevBtn = document.getElementById("projectsPrev");
  const nextBtn = document.getElementById("projectsNext");
  const dots = document.querySelectorAll("[data-dot]");
  const carousel = document.querySelector(".projects-carousel");

  if (!track || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  let autoplayInterval;

  function update() {
    if (!track) return;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) =>
      dot.classList.toggle("is-active", i === currentIndex),
    );
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % projects.length;
    update();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length;
    update();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  prevBtn.onclick = () => {
    prevSlide();
    startAutoplay();
  };

  nextBtn.onclick = () => {
    nextSlide();
    startAutoplay();
  };

  dots.forEach((dot) => {
    dot.onclick = () => {
      currentIndex = parseInt(dot.dataset.dot);
      update();
      startAutoplay();
    };
  });

  if (carousel) {
    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
  }

  startAutoplay();
}


function setupContactForm() {
  const form = document.getElementById("contactForm");
  const btn = document.getElementById("sendBtn");
  const text = document.getElementById("sendBtnText");
  if (!form || !btn) return;

  form.addEventListener("submit", function (e) {
    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const message = document.getElementById("message")?.value.trim();

    if (!name || !email || !message) {
      e.preventDefault();
      showToast("Please fill in all required fields.", "error");
      return;
    }

    text.textContent = "Sending…";
    btn.disabled = true;
    btn.style.opacity = "0.7";
  });

  window.addEventListener("pageshow", function () {
    text.textContent = "Send Message";
    btn.disabled = false;
    btn.style.opacity = "";
  });
}


function showToast(message, type = "info") {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "2rem",
      right: "2rem",
      padding: "0.9rem 1.5rem",
      borderRadius: "0.75rem",
      fontSize: "0.9rem",
      fontWeight: "600",
      zIndex: "9999",
      maxWidth: "340px",
      transition: "opacity 0.3s, transform 0.3s",
      opacity: "0",
      transform: "translateY(20px)",
      fontFamily: "inherit",
      backdropFilter: "blur(12px)",
    });
    document.body.appendChild(toast);
  }

  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const colors = {
    info: { bg: "var(--bg-overlay)", border: "#6366f1", color: "var(--white)" },
    error: { bg: "var(--bg-overlay)", border: "#ef4444", color: "#ef4444" },
    success: { bg: "var(--bg-overlay)", border: "#4ade80", color: "#4ade80" },
  };

  const c = colors[type] || colors.info;
  Object.assign(toast.style, {
    background: c.bg,
    border: `1px solid ${c.border}`,
    color: c.color,
    opacity: "0",
    transform: "translateY(20px)",
  });

  toast.textContent = message;

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });

  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
  }, 3500);
}


function setupNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  let lastScrollY = 0;

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;


      if (scrollY > 60) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      lastScrollY = scrollY;
    },
    { passive: true },
  );


  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove("active"));
          const activeLink = document.querySelector(
            `.nav-link[href="#${entry.target.id}"]`,
          );
          if (activeLink) activeLink.classList.add("active");
        }
      });
    },
    { threshold: 0.3 },
  );

  sections.forEach((s) => observer.observe(s));
}


function setupHamburger() {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("navMenu");
  if (!btn || !menu) return;

  function closeMenu() {
    btn.classList.remove("active");
    menu.classList.remove("active");
    btn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  btn.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("active");
    btn.classList.toggle("active");
    btn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Close on link click
  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (
      !menu.contains(e.target) &&
      !btn.contains(e.target) &&
      menu.classList.contains("active")
    ) {
      closeMenu();
    }
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("active")) {
      closeMenu();
      btn.focus();
    }
  });
}

function setupTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  const icon = toggleBtn.querySelector("i");
  const storedTheme = localStorage.getItem("theme") || "dark";

  // Set initial theme
  document.documentElement.setAttribute("data-theme", storedTheme);
  updateIcon(storedTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateIcon(newTheme);
  });

  function updateIcon(theme) {
    if (theme === "dark") {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    }
  }
}


function setupScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
}


document.addEventListener("DOMContentLoaded", () => {
  // Set year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderSkills();
  renderSkillsMarquee();
  renderProjectsCarousel();
  renderProjectsGrid();
  setupContactForm();
  setupNavbar();
  setupHamburger();
  setupTheme();


  setTimeout(setupScrollAnimations, 100);
});
