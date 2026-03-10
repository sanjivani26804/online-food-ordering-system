export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

export const addToCart = (item) => {
  const cart = getCart();
  const existing = cart.find(i => i.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
};

export const removeFromCart = (id) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const updatedCart = cart.filter(item => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(updatedCart));
};

export const increaseQuantity = (id) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const updated = cart.map(item =>
    item.id === id
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );
  localStorage.setItem("cart", JSON.stringify(updated));
};

