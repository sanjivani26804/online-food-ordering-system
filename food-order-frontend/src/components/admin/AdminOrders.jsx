import { useEffect, useState } from "react";
import api from "../../api/api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status?status=${status}`);
    loadOrders();
  };

  const statusStyle = (status) => ({
    padding: "6px 10px",
    borderRadius: "8px",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
    background:
      status === "DELIVERED"
        ? "#d4f8d4"
        : status === "PREPARING"
        ? "#fff3cd"
        : "#eee",
    color:
      status === "DELIVERED"
        ? "green"
        : status === "PREPARING"
        ? "#fc8019"
        : "#555"
  });

  return (
    <div style={styles.container}>

      {/* Orders Section */}
      <div style={styles.ordersSection}>
      
        {orders.map(order => (
          <div key={order.id} style={styles.card}>
            <h4>Order #{order.id}</h4>
            <p>Total: ₹ {order.totalAmount}</p>

            {/* FOOD ITEMS */}
            <div style={styles.items}>
              {order.orderItems.map(item => (
                <p key={item.id}>
                  🍽️ {item.foodName} × {item.quantity}
                </p>
              ))}
            </div>

            <p>Status:</p>

            <select
              value={order.status}
              style={statusStyle(order.status)}
              onChange={(e) => updateStatus(order.id, e.target.value)}
            >
              <option value="PENDING">PENDING</option>
              <option value="PREPARING">PREPARING</option>
              <option value="DELIVERED">DELIVERED</option>
            </select>
          </div>
        ))}

      </div>


      {/* IMAGE SECTION */}
      <div style={styles.imageSection}>

        <img
          src="https://images.openai.com/static-rsc-3/Xdsfu9vkz5-SUbDalHZSrA9WGvsl8Xm-OULCwLlrvY2EY_nqRIaaNTKWBcMTgQqTOw_C1H5MNSnV3zufA_l1P4bZSJ96uyVn8Q_ZMB7xiDo?purpose=fullsize&v=1"
          alt="Order Delivery"
          style={styles.image}
        />

        <h3>Order Management</h3>

        <p>
          Manage customer orders, update delivery status and track
          food preparation in real time.
        </p>

      </div>

    </div>
  );
}

const styles = {

  container:{
    display:"flex",
    gap:"40px",
    alignItems:"flex-start"
  },

  ordersSection:{
    flex:2
  },

  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "14px",
    marginBottom: "16px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.12)"
  },

  items: {
    margin: "10px 0",
    color: "#444",
    fontSize: "14px"
  },

  imageSection:{
    flex:1,
    textAlign:"center",
    paddingTop:"40px"
  },

  image:{
    width:"220px",
    marginBottom:"20px"
  }

};