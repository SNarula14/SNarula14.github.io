// Theme toggle, mobile menu, email links, back-to-top. No dependencies.
(function () {
  var root = document.documentElement;

  // Theme toggle (initial theme is set by an inline script in <head> to avoid a flash).
  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  });

  // Mobile navigation.
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Email links are assembled here so the address isn't sitting in the HTML for scrapers.
  document.querySelectorAll("[data-email-user]").forEach(function (a) {
    var addr = a.getAttribute("data-email-user") + "@" + a.getAttribute("data-email-domain");
    a.href = "mailto:" + addr;
    if (a.hasAttribute("data-email-show")) a.textContent = addr;
  });

  // Footer year.
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Back-to-top button.
  var topBtn = document.querySelector(".to-top");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });
    topBtn.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  }
})();
