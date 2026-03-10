import { useEffect, useState } from "react";
import orderImage from "../../assets/order.png";

export default function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const storedOrders = localStorage.getItem("orders");

    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }

  }, []);

  return (
    <div style={styles.container}>

      {/* LEFT SIDE ORDERS */}
      <div style={styles.ordersSection}>

        <h2 style={styles.title}>📦 Your Orders</h2>

        {orders.length === 0 ? (
          <p style={styles.empty}>No orders placed yet</p>
        ) : (
          orders.map((order, index) => (
            <div key={index} style={styles.card}>
              <p><b>Item:</b> {order.name}</p>
              <p><b>Price:</b> ₹{order.price}</p>
            </div>
          ))
        )}

      </div>


      {/* RIGHT SIDE IMAGE */}

      <div style={styles.imageSection}>

        <img
          src={orderImage}
          alt="Orders"
          style={styles.image}
        />

        <h3>Track Your Orders</h3>

        <p>
          View all your placed food orders here.
        </p>

      </div>

    </div>
  );
}

const styles = {

container:{
display:"flex",
gap:"40px",
padding:"30px"
},

ordersSection:{
flex:2
},

title:{
marginBottom:"20px"
},

card:{
background:"#ffffff",
padding:"15px",
borderRadius:"10px",
marginBottom:"10px",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
},

empty:{
color:"#777"
},

imageSection:{
flex:1,
textAlign:"center",
paddingTop:"40px"
},

image:{
width:"230px",
marginBottom:"20px"
}

};  

