const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const enquiryForm = document.querySelector(".enquiry-form");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(enquiryForm);
    const academyEmail = enquiryForm.dataset.academyEmail || "ADD_ACADEMY_EMAIL_HERE";
    const subject = `NK Academy Enquiry - ${form.get("course") || "Course"}`;
    const body = [
      `Name: ${form.get("name") || ""}`,
      `Phone: ${form.get("phone") || ""}`,
      `Email: ${form.get("email") || ""}`,
      `Course: ${form.get("course") || ""}`,
      "",
      "Message:",
      form.get("message") || ""
    ].join("\n");

    if (academyEmail.includes("ADD_ACADEMY_EMAIL_HERE")) {
      window.alert("Add the academy email in contact.html data-academy-email before publishing. The enquiry has not been sent yet.");
      return;
    }

    window.location.href = `mailto:${encodeURIComponent(academyEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const revealTargets = document.querySelectorAll(
  ".section-heading, .intro-grid, .brand-proof__inner, .feature-card, .course-card, .trust-panel, .comparison, .testimonial-card, .admission-banner__inner, .faq-list details, .two-column, .mission-grid article, .course-detail, .outcome-grid div, .fee-table, .fee-help, .contact-panel, .enquiry-form, .map-grid, .location-gallery img"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((target, index) => {
    target.classList.add("reveal");
    target.style.transitionDelay = `${Math.min(index % 6, 5) * 70}ms`;
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -50px 0px" }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}
