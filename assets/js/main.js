(function () {
  "use strict";

  /* ─── Navbar: add shadow when scrolled ─────────────────────────── */
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 6);
    }, { passive: true });
  }

  /* ─── Active nav link ───────────────────────────────────────────── */
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link[data-page]").forEach((link) => {
    if (link.getAttribute("data-page") === page) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  /* ─── Smooth scroll for in-page links ──────────────────────────── */
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((a) => {
    a.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      let target;
      try { target = document.querySelector(href); } catch (_) { return; }
      if (!target) return;
      e.preventDefault();
      const hdr = document.querySelector(".site-header");
      const offset = hdr ? hdr.offsetHeight + 8 : 0;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    });
  });

  /* ─── Appointment form validation ──────────────────────────────── */
  const apptForm = document.getElementById("appointmentForm");
  if (apptForm) {
    apptForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;

      this.querySelectorAll("[required]").forEach((field) => {
        if (!field.value.trim()) {
          valid = false;
          field.classList.add("is-invalid");
          field.classList.remove("is-valid");
        } else {
          field.classList.remove("is-invalid");
          field.classList.add("is-valid");
        }
        if (field.type === "email" && field.value.trim()) {
          const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
          if (!ok) {
            valid = false;
            field.classList.add("is-invalid");
            field.classList.remove("is-valid");
          }
        }
      });

      const msgEl = document.getElementById("apptFeedback");
      if (valid) {
        msgEl.innerHTML =
          '<div class="alert alert-success mt-3" role="alert">' +
          '<strong>Request received!</strong> We\'ll call you within 2 hours to confirm your appointment.' +
          "</div>";
        this.reset();
        this.querySelectorAll(".is-valid").forEach((f) => f.classList.remove("is-valid"));
      } else {
        msgEl.innerHTML =
          '<div class="alert alert-danger mt-3" role="alert">Please complete all required fields.</div>';
      }
    });

    apptForm.querySelectorAll("[required]").forEach((field) => {
      field.addEventListener("input", function () {
        if (this.value.trim()) this.classList.remove("is-invalid");
      });
    });
  }

  /* ─── Scroll reveal ─────────────────────────────────────────────── */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
