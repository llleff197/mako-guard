(function () {
  const body = document.body;
  const toggle = document.querySelector(".nav-toggle");
  const sidebar = document.querySelector(".mobile-sidebar");
  const backdrop = document.querySelector(".sidebar-backdrop");
  const closeBtn = document.querySelector(".sidebar-close");

  if (!toggle || !sidebar || !backdrop) return;

  function openMenu() {
    body.classList.add("sidebar-open");
    toggle.setAttribute("aria-expanded", "true");
    sidebar.setAttribute("aria-hidden", "false");
  }

  function closeMenu() {
    body.classList.remove("sidebar-open");
    toggle.setAttribute("aria-expanded", "false");
    sidebar.setAttribute("aria-hidden", "true");
  }

  toggle.addEventListener("click", function () {
    if (body.classList.contains("sidebar-open")) closeMenu();
    else openMenu();
  });

  backdrop.addEventListener("click", closeMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);

  sidebar.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && body.classList.contains("sidebar-open")) {
      closeMenu();
    }
  });

  // Telegram Mini App
  if (window.Telegram && Telegram.WebApp) {
    const tg = Telegram.WebApp;
    tg.ready();
    tg.expand();
    body.classList.add("tg-mini-app");
    try {
      if (tg.themeParams && tg.themeParams.bg_color) {
        document.documentElement.style.setProperty("--bg", tg.themeParams.bg_color);
      }
    } catch (e) {}
  }
})();
