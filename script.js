const WHATSAPP_NUMBER = "201158189240";

// Set current copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Category card direct WhatsApp inquiry buttons
document.querySelectorAll(".whatsapp-item").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.getAttribute("data-item");
    const message = `Hello Steel Center! I would like to inquire about availability and prices for: ${item}.`;
    const url = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
  });
});

// Quick Quote Form -> formatted WhatsApp message
const quoteForm = document.getElementById("quoteForm");

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const orderType = document.getElementById("orderType").value;
  const category = document.getElementById("category").value;
  const details = document.getElementById("details").value.trim();

  const message = [
    `*New Quote Request — Steel Center*`,
    `*Name/Workshop:* ${name}`,
    `*Order Type:* ${orderType}`,
    `*Category:* ${category}`,
    `*Details:* ${details}`
  ].join("\n");

  const url = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});

