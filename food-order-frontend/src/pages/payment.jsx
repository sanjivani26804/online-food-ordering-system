import { useNavigate } from "react-router-dom";

export default function Payment() {

  const navigate = useNavigate();

  const handlePayment = () => {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    localStorage.setItem("orders", JSON.stringify(cart));

    localStorage.removeItem("cart");

    alert("Payment Successful 🎉");

    navigate("/orders");
  };

  return (
    <div>
      <h2>Payment</h2>

      <p>Choose Payment Method</p>

      <button onClick={handlePayment}>
        Pay Now
      </button>

    </div>
  );
}