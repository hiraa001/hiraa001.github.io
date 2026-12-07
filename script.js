// Terminal typing, rotating words, compare sliders, copy email, Islamabad clock,
// pointer glow and reveal-on-scroll. Everything still reads fine without JavaScript.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", function () {
    // mobile menu
    var btn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });

    // before / after sliders
    document.querySelectorAll(".compare").forEach(function (box) {
      var range = box.querySelector("input");
      var set = function () { box.style.setProperty("--pos", range.value + "%"); };
      range.addEventListener("input", set); set();
    });

    // copy email
    document.querySelectorAll(".copy").forEach(function (b) {
      b.addEventListener("click", function () {
        var done = function () { b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = "Copy"; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () {});
      });
    });

    // Islamabad local time
    var clock = document.getElementById("pk-time");
    var tick = function () {
      try { clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }); } catch (e) {}
    };
    tick(); setInterval(tick, 30000);
    document.getElementById("year").textContent = new Date().getFullYear();

    // glow follows the pointer
    if (!still) window.addEventListener("pointermove", function (e) {
      root.style.setProperty("--gx", e.clientX + "px");
      root.style.setProperty("--gy", e.clientY + "px");
    }, { passive: true });

    // reveal on scroll
    var items = document.querySelectorAll(".case, .app-card, .ai-card, .lab-card, .stack-col, .journey li, .stats, .sec-head");
    if (!("IntersectionObserver" in window) || still) { items.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    items.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  });
})();
