(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  $$("#navLinks a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  // Dark / light theme, persisted locally
  const themeToggle = $("#themeToggle");
  const savedTheme = localStorage.getItem("shahin-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
  }
  const updateThemeIcon = () => {
    if (themeToggle) themeToggle.textContent = document.documentElement.dataset.theme === "dark" ? "☼" : "☾";
  };
  updateThemeIcon();
  themeToggle?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("shahin-theme", next);
    updateThemeIcon();
  });

  // Scroll progress
  const progress = $("#scrollProgress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Reveal-on-scroll animation (respects reduced-motion)
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Project category filters
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");
  const projectCount = $("#projectCount");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter;
    let visible = 0;
    projectCards.forEach(card => {
      const show = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.classList.toggle("hidden", !show);
      if (show) visible++;
    });
    projectCount.textContent = `${String(visible).padStart(2, "0")} PROJECT${visible === 1 ? "" : "S"}`;
  }));

  // Contact form: opens the visitor's email app; no third-party backend required.
  $("#contactForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const name = $("#senderName").value.trim();
    const email = $("#senderEmail").value.trim();
    const message = $("#senderMessage").value.trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    $("#formNote").textContent = "Opening your email application…";
    window.location.href = `mailto:mdshahinalomcmt@gmail.com?subject=${subject}&body=${body}`;
  });

  // Footer year
  $("#year").textContent = new Date().getFullYear();
})();
