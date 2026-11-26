/* Ortak davranışlar: mobil menü, katman paneli, kaydırınca belirme */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  /* ---------- Mobil menü ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    window.matchMedia("(min-width: 64em)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- Katman paneli (ana sayfa) ---------- */
  var layers = Array.prototype.slice.call(document.querySelectorAll(".layer"));
  var rows = Array.prototype.slice.call(document.querySelectorAll(".layers__row"));

  function bringToFront(index) {
    var order = [index];
    layers.forEach(function (_, i) {
      if (i !== index) order.push(i);
    });
    order.forEach(function (layerIndex, pos) {
      layers[layerIndex].setAttribute("data-pos", String(pos));
    });
    rows.forEach(function (row, i) {
      row.setAttribute("aria-pressed", String(i === index));
    });
  }

  rows.forEach(function (row, i) {
    row.addEventListener("click", function () {
      bringToFront(i);
    });
  });

  /* ---------- Kaydırınca belirme ---------- */
  var targets = document.querySelectorAll("[data-reveal], .skills");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    targets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    targets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Yıl ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
