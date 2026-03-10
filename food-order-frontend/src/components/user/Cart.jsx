import { useEffect, useState } from "react";

export default function Cart() {

  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [address, setAddress] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handlePayment = () => {

    if (!address) {
      alert("Please enter delivery address");
      return;
    }

    if (paymentMethod === "UPI" && !upiId) {
      alert("Please enter UPI ID");
      return;
    }

    if (paymentMethod === "CARD" && !cardNumber) {
      alert("Please enter Card Number");
      return;
    }

    const order = {
      items: cart,
      address: address,
      payment: paymentMethod,
      total: total,
      date: new Date().toLocaleString()
    };

    localStorage.setItem("orders", JSON.stringify(order));
    localStorage.removeItem("cart");

    alert("Order Placed Successfully 🎉");

    window.location.href = "/user-dashboard/orders";
  };

  return (
    <div style={styles.container}>

      {/* CART CARD */}

      <div style={styles.card}>

        <h2>🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} style={styles.itemRow}>
                <span>{item.name}</span>
                <span>₹ {item.price}</span>

                <button
                  style={styles.removeBtn}
                  onClick={() => removeItem(index)}
                >
                  ❌
                </button>
              </div>
            ))}

            <hr />

            <h3>Total ₹ {total}</h3>

            <button
              style={styles.orderBtn}
              onClick={() => setShowCheckout(true)}
            >
              Place Order
            </button>
          </>
        )}

      </div>


      {/* CART IMAGE */}

      <div style={styles.imageContainer}>

        <img
          src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
          alt="Cart Illustration"
          style={styles.image}
        />

        <h3>Your Shopping Cart</h3>

        <p style={styles.imageText}>
          Add your favourite food items and place your order easily.
        </p>

      </div>


      {/* Checkout Popup */}

      {showCheckout && (
        <div style={styles.overlay}>

          <div style={styles.popup}>

            <h3>Add Delivery Address</h3>

            <textarea
              placeholder="Enter your delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={styles.textarea}
            />

            <h3>Select Payment Method</h3>

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              style={styles.select}
            >
              <option value="COD">Cash on Delivery</option>
              <option value="UPI">UPI</option>
              <option value="CARD">Card</option>
            </select>

            {paymentMethod === "UPI" && (
              <input
                placeholder="Enter UPI ID (example@upi)"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                style={styles.input}
              />
            )}

            {paymentMethod === "CARD" && (
              <input
                placeholder="Enter Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                style={styles.input}
              />
            )}

            <button
              style={styles.payBtn}
              onClick={handlePayment}
            >
              Confirm Order
            </button>

            <button
              style={styles.cancelBtn}
              onClick={() => setShowCheckout(false)}
            >
              Cancel
            </button>

          </div>

        </div>
      )}

    </div>
  );
}


const styles = {

  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "80px",
    marginTop: "40px"
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    width: "400px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
  },

  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px"
  },

  removeBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "16px"
  },

  orderBtn: {
    width: "100%",
    padding: "12px",
    background: "#ff7a18",
    color: "white",
    border: "none",
    borderRadius: "8px",
    marginTop: "15px",
    cursor: "pointer"
  },

  imageContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "260px"
  },

  image: {
    width: "180px"
  },

  imageText: {
    textAlign: "center",
    maxWidth: "220px"
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  popup: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "350px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  textarea: {
    padding: "10px",
    minHeight: "80px"
  },

  select: {
    padding: "10px"
  },

  input: {
    padding: "10px"
  },

  payBtn: {
    background: "#ff7a18",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  cancelBtn: {
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }

};