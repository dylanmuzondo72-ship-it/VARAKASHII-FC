const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const cartCount = document.getElementById("cartCount");
let cart = 0;

menuBtn?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    cart += 1;
    cartCount.textContent = cart;
    button.textContent = "Added";
    setTimeout(() => button.textContent = "Add", 900);
  });
});

const revealItems = document.querySelectorAll(".section, .fixture-card, .product, .video-card, .news article");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.1 });

revealItems.forEach(item => {
  item.classList.add("reveal");
  observer.observe(item);
});
