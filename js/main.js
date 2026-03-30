(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var recipient = contactForm.getAttribute("data-contact-email") || "contact@makorhebrew.org";
      var nameEl = contactForm.querySelector('[name="name"]');
      var emailEl = contactForm.querySelector('[name="email"]');
      var messageEl = contactForm.querySelector('[name="message"]');
      if (!nameEl || !emailEl || !messageEl) return;
      var name = String(nameEl.value || "").trim();
      var email = String(emailEl.value || "").trim();
      var message = String(messageEl.value || "").trim();
      if (!name || !email || !message) return;
      var subject = "Makor Hebrew Foundation — contact from " + name;
      var body =
        message +
        "\n\n—\n" +
        name +
        "\n" +
        email;
      window.location.href =
        "mailto:" +
        recipient +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();
