
/* =====================================
   MOBILE NAVIGATION
===================================== */

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const yearElement = document.querySelector('#year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =====================================
   REPEATING ANTI-GRAVITY SCROLL REVEAL
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const revealElements = document.querySelectorAll(
    ".section-heading, .section-kicker, " +
    ".about-grid, .skill-grid, .timeline, " +
    ".work-grid, .recognition-grid, " +
    ".education-row, .resource-links"
  );

  revealElements.forEach(element => {
    element.classList.add("scroll-reveal");

    if (
      element.classList.contains("about-grid") ||
      element.classList.contains("skill-grid") ||
      element.classList.contains("work-grid")
    ) {
      element.classList.add("scroll-stagger");
    }
  });

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.remove("is-visible");
          void entry.target.offsetWidth;
          entry.target.classList.add("is-visible");

        } else {
          entry.target.classList.remove("is-visible");
        }

      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

/* =====================================
   CLICK-TO-ELEVATE CARD INTERACTION
===================================== */

const interactiveCards = document.querySelectorAll(
  ".about-panel, .skill-card, .work-card, .education-row"
);

interactiveCards.forEach(card => {

  card.setAttribute("tabindex", "0");

  card.addEventListener("click", () => {

    const wasSelected = card.classList.contains("card-selected");

    // Remove previous selected card
    interactiveCards.forEach(item => {
      item.classList.remove("card-selected");
      item.setAttribute("aria-pressed", "false");
    });

    // Toggle current card
    if (!wasSelected) {
      card.classList.add("card-selected");
      card.setAttribute("aria-pressed", "true");
    }

  });

  card.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }

  });

});

});


/* =====================================
   THEME STUDIO
   DARK / LIGHT / BRIGHT
   BACKGROUND COLOUR SELECTION
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const topbar = document.querySelector(".topbar");

  if (!topbar || document.querySelector(".theme-studio")) return;

  const themeStudio = document.createElement("div");
  themeStudio.className = "theme-studio";

  themeStudio.innerHTML = `
    <button class="theme-trigger" type="button"
      aria-label="Open appearance settings"
      aria-expanded="false"
      aria-controls="theme-panel">

      <span class="theme-trigger-icon" aria-hidden="true">◐</span>
      <span class="theme-trigger-label">Appearance</span>
    </button>

    <div class="theme-panel" id="theme-panel" hidden>

      <div class="theme-panel-heading">
        <div>
          <strong>Theme studio</strong>
          <small>Personalise your experience</small>
        </div>
        <button class="theme-close" type="button"
          aria-label="Close appearance settings">×</button>
      </div>

      <div class="theme-control-group">
        <span class="theme-control-label">Choose a theme</span>

        <div class="theme-options" role="group"
          aria-label="Choose a theme">

          <button type="button" data-theme-choice="dark"
            aria-pressed="true">
            <span>◐</span> Dark
          </button>

          <button type="button" data-theme-choice="light"
            aria-pressed="false">
            <span>☼</span> Light
          </button>

          <button type="button" data-theme-choice="bright"
            aria-pressed="false">
            <span>✦</span> Bright
          </button>

        </div>
      </div>

      <div class="theme-control-group">
        <span class="theme-control-label">Background colour</span>

        <div class="background-options" role="group"
          aria-label="Choose background colour">

          <button type="button" data-background="#0b1020"
            aria-label="Midnight background"
            title="Midnight"
            class="swatch swatch-midnight"
            aria-pressed="true"></button>

          <button type="button" data-background="#10283d"
            aria-label="Ocean background"
            title="Ocean"
            class="swatch swatch-ocean"
            aria-pressed="false"></button>

          <button type="button" data-background="#172554"
            aria-label="Navy background"
            title="Navy"
            class="swatch swatch-navy"
            aria-pressed="false"></button>

          <button type="button" data-background="#312e81"
            aria-label="Indigo background"
            title="Indigo"
            class="swatch swatch-indigo"
            aria-pressed="false"></button>

          <button type="button" data-background="#064e3b"
            aria-label="Emerald background"
            title="Emerald"
            class="swatch swatch-emerald"
            aria-pressed="false"></button>

          <button type="button" data-background="#581c87"
            aria-label="Purple background"
            title="Purple"
            class="swatch swatch-purple"
            aria-pressed="false"></button>

        </div>
      </div>

      <p class="theme-panel-note">
        Your preference is saved on this device.
      </p>

    </div>
  `;

  const nav = topbar.querySelector("#nav");

  if (nav) {
    topbar.insertBefore(themeStudio, nav);
  } else {
    topbar.appendChild(themeStudio);
  }

  const trigger = themeStudio.querySelector(".theme-trigger");
  const panel = themeStudio.querySelector(".theme-panel");
  const closeButton = themeStudio.querySelector(".theme-close");

  const themeButtons = [
    ...themeStudio.querySelectorAll("[data-theme-choice]")
  ];

  const backgroundButtons = [
    ...themeStudio.querySelectorAll("[data-background]")
  ];


  /* Theme colour definitions */

  const palettes = {

    dark: {
      text: "#f3f6ff",
      muted: "#a5b0c7",
      panel: "#111a2e",
      panel2: "#151f36",
      line: "rgba(180,198,230,.16)",
      nav: "rgba(11,16,32,.9)",
      surface: "#10182a"
    },

    light: {
      text: "#172033",
      muted: "#596579",
      panel: "#ffffff",
      panel2: "#f1f5f9",
      line: "rgba(35,55,85,.16)",
      nav: "rgba(248,250,252,.92)",
      surface: "#e8eef6"
    },

    bright: {
      text: "#fffdf7",
      muted: "#e2ddfa",
      panel: "#292052",
      panel2: "#352866",
      line: "rgba(235,220,255,.23)",
      nav: "rgba(35,25,75,.92)",
      surface: "#24194f"
    }

  };


  /* Apply selected theme */

  const applyTheme = (theme, background, save = true) => {

    const selected = palettes[theme] ? theme : "dark";
    const palette = palettes[selected];

    const root = document.documentElement;

    root.dataset.theme = selected;

    root.style.setProperty("--bg", background);
    root.style.setProperty("--text", palette.text);
    root.style.setProperty("--muted", palette.muted);
    root.style.setProperty("--panel", palette.panel);
    root.style.setProperty("--panel2", palette.panel2);
    root.style.setProperty("--line", palette.line);
    root.style.setProperty("--theme-nav", palette.nav);
    root.style.setProperty("--theme-surface", palette.surface);

    themeButtons.forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.themeChoice === selected)
      );
    });

    backgroundButtons.forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.background === background)
      );
    });

    if (save) {
      try {
        localStorage.setItem("shri-portfolio-theme", selected);
        localStorage.setItem("shri-portfolio-background", background);
      } catch (error) {
        // Theme remains functional if storage is unavailable.
      }
    }

  };


  /* Restore saved preferences */

  let savedTheme = "dark";
  let savedBackground = "#0b1020";

  try {
    savedTheme =
      localStorage.getItem("shri-portfolio-theme") || savedTheme;

    savedBackground =
      localStorage.getItem("shri-portfolio-background") || savedBackground;

  } catch (error) {
    // Use default preferences.
  }

  if (!/^#[0-9a-fA-F]{6}$/.test(savedBackground)) {
    savedBackground = "#0b1020";
  }

  applyTheme(savedTheme, savedBackground, false);


  /* Open and close Theme Studio */

  trigger.addEventListener("click", () => {

    const isOpen = !panel.hidden;

    panel.hidden = isOpen;

    trigger.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

  });

  closeButton.addEventListener("click", () => {

    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");

  });


  /* Theme selection */

  themeButtons.forEach(button => {

    button.addEventListener("click", () => {

      const currentBackground =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--bg").trim() || "#0b1020";

      applyTheme(
        button.dataset.themeChoice,
        currentBackground
      );

    });

  });


  /* Background selection */

  backgroundButtons.forEach(button => {

    button.addEventListener("click", () => {

      const currentTheme =
        document.documentElement.dataset.theme || "dark";

      applyTheme(
        currentTheme,
        button.dataset.background
      );

    });

  });


  /* Close on outside click */

  document.addEventListener("click", event => {

    if (!themeStudio.contains(event.target)) {

      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");

    }

  });


  /* Close with Escape */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !panel.hidden) {

      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");

      trigger.focus();

    }

  });

});



/* Card selection - click only */

const interactiveCards = document.querySelectorAll(
  ".about-panel, .skill-card, .work-card, .education-row"
);

interactiveCards.forEach(card => {

  card.setAttribute("tabindex", "0");

  card.addEventListener("click", () => {

    const wasSelected = card.classList.contains("card-selected");

    interactiveCards.forEach(item => {
      item.classList.remove("card-selected");
      item.setAttribute("aria-pressed", "false");
    });

    if (!wasSelected) {
      card.classList.add("card-selected");
      card.setAttribute("aria-pressed", "true");
    }

  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });

});

document.addEventListener("DOMContentLoaded", () => {
  const metrics = document.querySelector(".metrics");

  if (!metrics) return;

  const counters = metrics.querySelectorAll(".count-up");
  let animationFrame;

  function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || "";
    const duration = 1600;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(target * easedProgress);

      counter.textContent = currentValue + suffix;

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + suffix;
      }
    }

    animationFrame = requestAnimationFrame(updateCounter);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach((counter) => {
            counter.textContent = "0";
            animateCounter(counter);
          });
        } else {
          // Reset when section leaves viewport
          cancelAnimationFrame(animationFrame);
          counters.forEach((counter) => {
            counter.textContent = "0";
          });
        }
      });
    },
    {
      threshold: 0.4
    }
  );

  observer.observe(metrics);
});
