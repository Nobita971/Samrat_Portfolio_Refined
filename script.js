document.addEventListener("DOMContentLoaded", () => {

  // Light / dark theme toggle (remembers the visitor's choice).
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle?.querySelector(".theme-icon");
  const savedTheme = localStorage.getItem("samrat-portfolio-theme");
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    if (themeToggle) {
      const nextMode = theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", `Switch to ${nextMode} mode`);
      themeToggle.setAttribute("title", `Switch to ${nextMode} mode`);
    }
  }

  applyTheme(initialTheme);
  themeToggle?.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("samrat-portfolio-theme", nextTheme);
  });

  // Hide the loading screen once the page and its images have loaded.
  const loader = document.getElementById("pageLoader");
  const hideLoader = () => loader?.classList.add("is-hidden");
  if (document.readyState === "complete") {
    setTimeout(hideLoader, 250);
  } else {
    window.addEventListener("load", () => setTimeout(hideLoader, 250), { once: true });
  }

  // Typing animation.
  const typingText = document.getElementById("typingText");
  const roles = ["IT Enthusiast", "Web Developer", "Technology Learner", "Content Creator"];
  let roleIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeRole() {
    if (!typingText) return;
    const role = roles[roleIndex];
    typingText.textContent = role.slice(0, letterIndex);

    if (!deleting && letterIndex < role.length) {
      letterIndex++;
      setTimeout(typeRole, 95);
    } else if (!deleting) {
      deleting = true;
      setTimeout(typeRole, 1300);
    } else if (letterIndex > 0) {
      letterIndex--;
      setTimeout(typeRole, 45);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 250);
    }
  }
  if (typingText) typeRole();

  // Mobile navigation.
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    menuToggle?.classList.remove("is-open");
    navLinks?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // Reveal elements when they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Header shadow and active section link.
  const header = document.getElementById("siteHeader");
  const sections = document.querySelectorAll("main section[id]");
  const links = navLinks?.querySelectorAll("a") ?? [];

  function updateOnScroll() {
    header?.classList.toggle("scrolled", window.scrollY > 20);
    let activeId = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 170) activeId = section.id;
    });
    links.forEach(link => {
      const active = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", active);
    });
  }
  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  // Current year.
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
});
