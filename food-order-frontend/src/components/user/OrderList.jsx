import { useEffect, useState } from "react";
import { getUserOrders, cancelOrder } from "../../services/orderService";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const userId = 1; // logged-in user id

  const loadOrders = async () => {
    const res = await getUserOrders(userId);
    setOrders(res.data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm("Cancel this order?")) return;
    await cancelOrder(orderId);
    loadOrders();
  };

  return (
    <div style={styles.wrapper}>
      <h3 style={styles.heading}>📦 My Orders</h3>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map(order => (
        <div key={order.id} style={styles.card}>
          <div>
            <strong>Order #{order.id}</strong>
            <p>Total: ₹ {order.totalAmount}</p>
            <p>
              Status:{" "}
              <span style={styles.status(order.status)}>
                {order.status}
              </span>
            </p>
          </div>

          {/* ✅ Cancel only if PENDING */}
          {order.status === "PENDING" && (
            <button
              style={styles.cancelBtn}
              onClick={() => handleCancel(order.id)}
            >
              Cancel
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  wrapper: {
    maxWidth: "700px",
    margin: "20px auto"
  },
  heading: {
    marginBottom: "15px"
  },
  card: {
    background: "#fff",
    padding: "12px 16px",
    borderRadius: "12px",
    marginBottom: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  cancelBtn: {
    background: "#ff4d4f",
    color: "#fff",
    border: "none",
    padding: "6px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px"
  },
  status: (status) => ({
    fontWeight: "bold",
    color:
      status === "PENDING"
        ? "#fa8c16"
        : status === "PREPARING"
        ? "#1677ff"
        : "#52c41a"
  })
};
