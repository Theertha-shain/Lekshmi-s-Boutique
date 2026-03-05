// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navToggle.classList.remove("open");
      navLinks.classList.remove("open");
    }
  });
}

// Year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

// Simple scroll reveal for sections
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

document
  .querySelectorAll('[data-animate="fade-up"]')
  .forEach((el) => observer.observe(el));

// Enhance existing sections with fade-up animation
["about", "collections", "locations", "contact"].forEach((id) => {
  const section = document.getElementById(id);
  if (section && !section.hasAttribute("data-animate")) {
    section.setAttribute("data-animate", "fade-up");
    observer.observe(section);
  }
});

// Appointment form handling – send details to WhatsApp
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm instanceof HTMLFormElement) {
  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(appointmentForm);
    const name = (formData.get("name") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const date = (formData.get("date") || "").toString().trim();
    const time = (formData.get("time") || "").toString().trim();
    const service = (formData.get("service") || "").toString().trim();
    const notes = (formData.get("notes") || "").toString().trim();

    if (!name || !phone || !date || !time || !service) {
      alert("Please fill in all required fields to book your appointment.");
      return;
    }

    const lines = [
      `Appointment request from ${name}`,
      "",
      `Phone: ${phone}`,
      `Preferred date: ${date}`,
      `Preferred time: ${time}`,
      `Service: ${service}`,
    ];

    if (notes) {
      lines.push("", `Additional notes: ${notes}`);
    }

    const message = encodeURIComponent(lines.join("\n"));
    const boutiqueNumber = "919526313235"; // Lekshmi's boutique WhatsApp number (without +)
    const whatsappUrl = `https://wa.me/${boutiqueNumber}?text=${message}`;

    window.open(whatsappUrl, "_blank");
    appointmentForm.reset();
  });
}
