document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#name").value.trim();
      var email = form.querySelector("#email").value.trim();
      var phone = form.querySelector("#phone").value.trim();
      var service = form.querySelector("#service").value;
      var message = form.querySelector("#message").value.trim();

      var subject = encodeURIComponent("Consultation Request: " + (service || "General Inquiry"));
      var bodyLines = [
        "Name: " + name,
        "Phone: " + phone,
        "Email: " + email,
        "Service of interest: " + service,
        "",
        "Message:",
        message
      ];
      var body = encodeURIComponent(bodyLines.join("\n"));

      window.location.href =
        "mailto:Bluegrasslegacystonecare@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
});
