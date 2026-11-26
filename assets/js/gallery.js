/* Galeri: <dialog> tabanlı büyütülmüş görüntüleme, klavye ile gezinme */
(function () {
  "use strict";

  var dialog = document.getElementById("lightbox");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".gallery__button"));
  if (!dialog || !buttons.length || typeof dialog.showModal !== "function") return;

  var img = dialog.querySelector("img");
  var caption = dialog.querySelector(".lightbox__caption");
  var counter = dialog.querySelector(".lightbox__count");
  var current = 0;
  var opener = null;

  function show(index) {
    current = (index + buttons.length) % buttons.length;
    var btn = buttons[current];
    var thumb = btn.querySelector("img");
    img.src = btn.getAttribute("data-full");
    img.alt = thumb ? thumb.alt : "";
    caption.textContent = btn.getAttribute("data-caption") || "";
    if (counter) counter.textContent = current + 1 + " / " + buttons.length;
  }

  buttons.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      opener = btn;
      show(i);
      dialog.showModal();
    });
  });

  dialog.querySelector("[data-action='prev']").addEventListener("click", function () {
    show(current - 1);
  });
  dialog.querySelector("[data-action='next']").addEventListener("click", function () {
    show(current + 1);
  });
  dialog.querySelector("[data-action='close']").addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  /* Arka plana tıklayınca kapat */
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", function () {
    if (opener) opener.focus();
  });
})();
