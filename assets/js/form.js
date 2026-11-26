/* İletişim formu: istemci tarafı doğrulama ve dürüst geri bildirim.
   Not: Sitede sunucu (backend) olmadığı için mesaj GÖNDERİLMEZ.
   Gerçek gönderim için Formspree, Netlify Forms veya kendi sunucunuz bağlanmalıdır. */
(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var lang = document.documentElement.lang === "en" ? "en" : "tr";
  var text = {
    tr: {
      required: "Bu alan zorunlu.",
      name: "Adınız en az 2 karakter olmalı.",
      email: "Geçerli bir e-posta adresi girin (ör. ad@ornek.com).",
      message: "Mesajınız en az 20 karakter olmalı.",
      consent: "Devam etmek için onay kutusunu işaretleyin.",
      summary: "Formda düzeltilmesi gereken alanlar var.",
      ok: "Form doğru dolduruldu. Ancak bu site henüz bir sunucuya bağlı olmadığı için mesajınız gönderilmedi. Lütfen yukarıdaki e-posta adresinden doğrudan ulaşın."
    },
    en: {
      required: "This field is required.",
      name: "Your name must be at least 2 characters.",
      email: "Enter a valid email address (e.g. name@example.com).",
      message: "Your message must be at least 20 characters.",
      consent: "Tick the checkbox to continue.",
      summary: "Some fields need to be fixed.",
      ok: "The form is filled in correctly. However, this site is not connected to a server yet, so your message was not sent. Please reach out directly via the email address above."
    }
  }[lang];

  var status = document.getElementById("form-status");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate(field) {
    var value = field.type === "checkbox" ? field.checked : field.value.trim();
    var msg = "";

    if (field.type === "checkbox") {
      if (field.required && !value) msg = text.consent;
    } else if (field.required && !value) {
      msg = text.required;
    } else if (field.name === "name" && value.length < 2) {
      msg = text.name;
    } else if (field.type === "email" && !emailPattern.test(value)) {
      msg = text.email;
    } else if (field.name === "message" && value.length < 20) {
      msg = text.message;
    }

    var error = document.getElementById(field.id + "-error");
    if (error) error.textContent = msg;
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll("input, textarea"));

  fields.forEach(function (field) {
    field.addEventListener("blur", function () {
      if (field.value || field.getAttribute("aria-invalid")) validate(field);
    });
    field.addEventListener("input", function () {
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = null;

    fields.forEach(function (field) {
      if (!validate(field) && !firstInvalid) firstInvalid = field;
    });

    status.classList.toggle("is-error", Boolean(firstInvalid));

    if (firstInvalid) {
      status.textContent = text.summary;
      firstInvalid.focus();
      return;
    }

    status.textContent = text.ok;
    form.reset();
    fields.forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });
  });
})();
