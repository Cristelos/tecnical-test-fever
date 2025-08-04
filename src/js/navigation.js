// Navigation menu responsive
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const menuLinks = document.querySelectorAll(".mobile-menu-panel a");
const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  mobileMenuOverlay.classList.toggle("open");
  menuToggle.classList.toggle("active");
  mobileMenu.setAttribute("tabindex", "-1");
  mobileMenu.focus();
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    mobileMenuOverlay.classList.remove("open");
    menuToggle.classList.remove("active");
  });
});

mobileMenuOverlay.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  mobileMenuOverlay.classList.remove("open");
  menuToggle.classList.remove("active");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    mobileMenu.classList.remove("open");
    mobileMenuOverlay.classList.remove("open");
    menuToggle.classList.remove("active");
  }
});

// Cart panel logic
const cartPanel = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");
const cartIcon = document.querySelector(".shopping-cart-navigation");
const closeCartBtn = document.getElementById("close-cart");
const checkoutBtn = document.getElementById("checkout-button");

cartIcon.addEventListener("click", () => {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("open");
  cartPanel.setAttribute("tabindex", "-1");
  cartPanel.focus();
});

closeCartBtn.addEventListener("click", () => {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
});

checkoutBtn.addEventListener("click", () => {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
});

cartOverlay.addEventListener("click", () => {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
});
