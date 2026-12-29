// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close mobile menu when a link is clicked
document.querySelectorAll("#nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Scroll reveal animation + skill progress bar fill
const revealElements = document.querySelectorAll(".reveal");
const progressBars = document.querySelectorAll(".progress");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Animate progress bars when Skills section enters view
        if (entry.target.classList.contains("skills-grid")) {
          progressBars.forEach((bar) => {
            bar.style.width = bar.getAttribute("data-width");
          });
        }
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => observer.observe(el));

// Front-end Contact Form validation & feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.style.color = "#dc2626";
    formStatus.textContent = "Please fill out all fields.";
    return;
  }

  formStatus.style.color = "#1d4ed8";
  formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
  contactForm.reset();
});