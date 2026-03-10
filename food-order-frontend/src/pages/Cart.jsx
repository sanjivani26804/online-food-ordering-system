import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../../utils/cartUtils";
import { placeOrder } from "../../services/orderService";
import { useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const [showCheckout, setShowCheckout] = useState(false);
const [address, setAddress] = useState("");

  const handleRemove = (id) => {
    const updatedCart = removeFromCart(id);
    setCart(updatedCart);
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const orderData = {
      totalAmount: total,
      user: { id: 1 },
      orderItems: cart.map(item => ({
        foodName: item.name,
        price: item.price,
        quantity: item.quantity
      }))
    };

    try {
      await placeOrder(orderData);
      alert("Order placed successfully 🎉");
      localStorage.removeItem("cart");
      setCart([]);
    } catch {
      alert("Failed to place order");
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.cartCard}>
        <h3 style={styles.title}>🛒 Your Cart</h3>

        {cart.length === 0 ? (
          <p style={styles.empty}>Your cart is empty</p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} style={styles.itemRow}>
                <span>{item.name} × {item.quantity}</span>

                <span>
                  ₹ {item.price * item.quantity}
                  <button
                    onClick={() => handleRemove(item.id)}
                    style={styles.removeBtn}
                  >
                    ❌
                  </button>
                </span>
              </div>
            ))}

            <div style={styles.divider} />

            <div style={styles.totalRow}>
              <span>Total</span>
              <span>₹ {total}</span>
            </div>

            <button
  className="order-btn"
  onClick={() => setShowCheckout(true)}
>
  Place Order
</button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "60vh"
  },
  cartCard: {
    width: "380px",
    background: "#ffffff",
    borderRadius: "18px",
    padding: "25px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    fontSize: "15px"
  },
  removeBtn: {
    marginLeft: "10px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "14px"
  },
  divider: {
    height: "1px",
    background: "#eee",
    margin: "15px 0"
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontWeight: "bold",
    fontSize: "16px",
    marginBottom: "15px"
  },
  orderBtn: {
    width: "100%",
    background: "#fc8019",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer"
  },
  empty: {
    textAlign: "center",
    color: "#888"
  }
};
