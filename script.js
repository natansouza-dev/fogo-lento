// Fogo Lento - small, dependency-free interactions.

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("open", !open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("open");
    }
  });

  // Floating embers in the hero
  const embers = document.querySelector(".embers");
  if (embers && !reduceMotion) {
    for (let i = 0; i < 28; i++) {
      const ember = document.createElement("i");
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.animationDuration = `${6 + Math.random() * 8}s`;
      ember.style.animationDelay = `${-Math.random() * 14}s`;
      ember.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
      ember.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);
      embers.appendChild(ember);
    }
  }

  // Accessible menu tabs (arrow keys move between tabs)
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const selectTab = (tab) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") selectTab(tabs[(i + 1) % tabs.length]);
      if (e.key === "ArrowLeft") selectTab(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });

  // Reveal sections on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Reservation form validation
  const form = document.getElementById("reserve-form");
  const dateInput = document.getElementById("date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;

  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email."),
    date: (v) => (!v ? "Please choose a date." : v < today ? "Please choose a future date." : ""),
    time: (v) => (v ? "" : "Please choose a time."),
    guests: (v) => (v >= 1 && v <= 10 ? "" : "1 to 10 guests. For more, please call us."),
  };

  const validate = (field) => {
    const message = rules[field.name](field.value);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    field.closest(".field").querySelector(".error").textContent = message;
    return !message;
  };

  Object.keys(rules).forEach((name) => {
    form.elements[name].addEventListener("blur", (e) => validate(e.target));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = Object.keys(rules).map((name) => form.elements[name]);
    const valid = fields.map(validate).every(Boolean);
    if (!valid) {
      fields.find((f) => f.getAttribute("aria-invalid") === "true").focus();
      return;
    }
    const success = form.querySelector(".form-success");
    const date = new Date(`${form.date.value}T00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    success.textContent = `Thanks, ${form.name.value.trim()}! Your table for ${form.guests.value} on ${date} at ${form.time.value} is requested. We'll confirm by email.`;
    success.hidden = false;
    form.reset();
    form.guests.value = 2;
  });
})();
