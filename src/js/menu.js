// Menu and cart logic
let cart = [];
let totalItems = 0;

const menuItems = document.querySelectorAll(".menu-item");
const cartQuantityCounter = document.getElementById("items-quantity");

menuItems.forEach((item) => {
  const button = item.querySelector(".cta-button--secondary");
  button.addEventListener("click", () => {
    calculator(item);

    updateCart(item);
  });
});

// Menú items calculator
function calculator(menuItem) {
  let subtotal = 0;

  const priceElement = menuItem.querySelector(".menu-price");
  const quantityInput = menuItem.querySelector(".menu-quantity");
  const title = menuItem.querySelector(".menu-title").textContent;

  let price = parseFloat(priceElement.dataset.price);
  let quantity = parseInt(quantityInput.value) || 0;

  if (title.toLowerCase().includes("milkshake")) {
    price *= 0.8;
  }

  subtotal += price * quantity;

  const finalPrice = subtotal * 1.21;
}

// Cart list calculator
function updateCart(menuItem) {
  const name = menuItem.querySelector(".menu-title").textContent;
  let price = parseFloat(menuItem.querySelector(".menu-price").dataset.price);
  const quantityInput = menuItem.querySelector(".menu-quantity");
  const quantity = parseInt(quantityInput.value) || 0;

  // Discount
  let discount = false;

  const hasDiscount = name.toLowerCase().includes("milkshake");
  if (hasDiscount) {
    price *= 0.8;
    discount = true;
  }

  // Already on cart
  const existingItem = cart.find((item) => item.name === name);

  if (existingItem) {
    existingItem.quantity += quantity;
    existingItem.total = existingItem.quantity * price;
  } else {
    cart.push({
      name,
      quantity,
      price,
      total: price * quantity,
      discount: discount,
    });
  }

  // Update counter items
  totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartQuantityCounter.textContent = totalItems;

  // Reset input
  quantityInput.value = 1;

  renderCart();
}

// Cart panel elements
function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalContainer = document.getElementById("cart-total");

  // Clean HTML
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">Your cart is empty</p>`;
    totalContainer.textContent = "Total: $0.00";
    return;
  }

  let subtotal = 0;

  cart.forEach((cartItem) => {
    subtotal += cartItem.total;

    const cartElement = document.createElement("div");
    cartElement.classList.add("cart-item");
    cartElement.innerHTML = `
    <span class="cart-item-name">
      ${cartItem.name}
      ${cartItem.discount ? '<span class="discount-badge"> -20%</span>' : ""}
    </span>
    <span class="cart-item-quantity">${cartItem.quantity} x  $${cartItem.price.toFixed(2)} = </span>
    <span class="cart-item-price">$${cartItem.total.toFixed(2)}</span>
  `;
    cartItemsContainer.appendChild(cartElement);
  });

  const finalPrice = subtotal * 1.21;
  totalContainer.innerHTML = `Total: $${finalPrice.toFixed(
    2
  )} <span class="valt">(VAT included)</span>`;
}
