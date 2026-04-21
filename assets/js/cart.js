const CART_STORAGE_KEY = "leosCafeCart";

function getCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((cartItem) => cartItem.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart(cart);
  return cart;
}

function removeFromCart(itemId) {
  const updated = getCart().filter((item) => item.id !== itemId);
  saveCart(updated);
  return updated;
}

function updateQuantity(itemId, change) {
  const cart = getCart()
    .map((item) =>
      item.id === itemId ? { ...item, quantity: Math.max(0, item.quantity + change) } : item
    )
    .filter((item) => item.quantity > 0);

  saveCart(cart);
  return cart;
}

function clearCart() {
  saveCart([]);
}

function getCartTotals() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { totalItems, totalPrice };
}

function formatPrice(price) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

function buildWhatsappMessage(customer, cart, totalPrice) {
  const lines = [
    "New Order from Website",
    `Customer Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    "Items:",
  ];

  cart.forEach((item) => {
    lines.push(`- ${item.name} x${item.quantity} = ${formatPrice(item.price * item.quantity)}`);
  });

  lines.push(`Total Price: ${formatPrice(totalPrice)}`);

  return encodeURIComponent(lines.join("\n"));
}
