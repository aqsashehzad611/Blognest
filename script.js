/* ==========================================================================
   BlogNest - Shared JavaScript
   Handles:
     1. Mobile navigation menu toggle (below 768px)
     2. Contact form client-side validation
     3. Newsletter signup form feedback (frontend only)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. Mobile Hamburger Menu Toggle
     Opens and closes the navigation links when the hamburger button is clicked.
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* ------------------------------------------------------------------------
     2. Contact Form Validation (contact.html)
     Checks that Name, Email, and Message are filled in and Email is valid.
     Does not submit to a backend; displays a clear status message instead.
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");

if (contactForm && contactFeedback) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Pehle hum khud check karenge, phir khud submit karenge

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    contactFeedback.className = "form-feedback";

    // Check for empty fields
    if (!name || !email || !message) {
      contactFeedback.textContent = "Please fill in your name, email address, and message.";
      contactFeedback.classList.add("form-feedback--error");
      return;
    }

    // Simple email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      contactFeedback.textContent = "Please enter a valid email address (for example, name@example.com).";
      contactFeedback.classList.add("form-feedback--error");
      return;
    }

    // Validation pass ho gayi — ab Formspree ko real data bhejo
    contactFeedback.textContent = "Sending your message...";
    contactFeedback.classList.add("form-feedback--success");

    fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { "Accept": "application/json" }
    })
      .then(function (response) {
        if (response.ok) {
          contactFeedback.textContent = "Thank you, " + name + "! Your message has been sent successfully.";
          contactForm.reset();
        } else {
          contactFeedback.textContent = "Something went wrong. Please try again later.";
          contactFeedback.classList.add("form-feedback--error");
        }
      })
      .catch(function () {
        contactFeedback.textContent = "Network error. Please check your connection and try again.";
        contactFeedback.classList.add("form-feedback--error");
      });
  });
}

  /* ------------------------------------------------------------------------
     3. Newsletter Signup Feedback (index.html)
     Frontend-only email validation for the newsletter box.
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterMessage = document.getElementById("newsletter-message");

  if (newsletterForm && newsletterMessage) {
    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const emailInput = document.getElementById("newsletter-email");
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        newsletterMessage.textContent = "Please enter a valid email address.";
        newsletterMessage.style.color = "#fecaca";
        return;
      }

      newsletterMessage.textContent = "Thanks for subscribing! (Demo mode — connect an email tool later.)";
      newsletterMessage.style.color = "#99f6e4";
      newsletterForm.reset();
    });
  }
});
