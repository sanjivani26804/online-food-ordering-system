import { useEffect, useState } from "react";
import api from "../../api/api";

export default function AdminUsers() {

const [users,setUsers] = useState([]);
const [orders,setOrders] = useState([]);
const [selectedUser,setSelectedUser] = useState(null);

useEffect(()=>{
loadUsers();
},[]);

const loadUsers = async ()=>{
const res = await api.get("/auth/users");
setUsers(res.data);
};

const viewOrders = async (userId)=>{

const res = await api.get(`/orders/user/${userId}`);

setOrders(res.data);
setSelectedUser(userId);

};

return(

<div style={styles.container}>

{/* LEFT SIDE USERS */}

<div style={styles.usersSection}>

<h2 style={styles.title}>👥 Users List</h2>

{users.map(user=>(

<div key={user.id} style={styles.card}>

<div style={styles.userInfo}>

<h3 style={styles.name}>{user.name}</h3>
<p style={styles.email}>{user.email}</p>

</div>

<button
style={styles.btn}
onClick={()=>viewOrders(user.id)}
>
View Orders
</button>

</div>

))}

</div>


{/* RIGHT SIDE IMAGE */}

<div style={styles.imageSection}>

<img
src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
alt="Users"
style={styles.image}
/>

<h3>User Management</h3>

<p>
Monitor registered users and manage their food orders easily </p>

</div>


{/* ORDERS MODAL */}

{selectedUser && (

<div style={styles.overlay}>

<div style={styles.popup}>

<h3>📦 User Orders</h3>

{orders.length===0 ? (
<p>No orders found</p>
) : (

orders.map(order=>(
<div key={order.id} style={styles.orderCard}>

<p><b>Order ID:</b> {order.id}</p>
<p><b>Total:</b> ₹ {order.totalAmount}</p>
<p><b>Status:</b> {order.status}</p>

</div>
))

)}

<button
style={styles.closeBtn}
onClick={()=>setSelectedUser(null)}
>
Close
</button>

</div>

</div>

)}

</div>

);

}

const styles={

container:{
display:"flex",
gap:"40px",
alignItems:"flex-start"
},

usersSection:{
flex:2
},

title:{
marginBottom:"20px"
},

card:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"#fff",
padding:"22px",
borderRadius:"16px",
marginBottom:"20px",
boxShadow:"0 6px 16px rgba(0,0,0,0.12)"
},

userInfo:{
display:"flex",
flexDirection:"column"
},

name:{
margin:"0",
fontSize:"18px",
fontWeight:"600"
},

email:{
margin:"5px 0 0 0",
color:"#555"
},

btn:{
background:"#ff7a18",
border:"none",
color:"#fff",
padding:"10px 18px",
borderRadius:"8px",
cursor:"pointer"
},

imageSection:{
flex:1,
textAlign:"center",
paddingTop:"40px"
},

image:{
width:"220px",
marginBottom:"20px"
},

overlay:{
position:"fixed",
top:0,
left:0,
width:"100%",
height:"100%",
background:"rgba(0,0,0,0.5)",
display:"flex",
justifyContent:"center",
alignItems:"center"
},

popup:{
background:"#fff",
padding:"25px",
borderRadius:"12px",
width:"400px"
},

orderCard:{
background:"#f7f7f7",
padding:"10px",
borderRadius:"8px",
marginBottom:"10px"
},

closeBtn:{
background:"#ff7a18",
color:"#fff",
border:"none",
padding:"8px 16px",
borderRadius:"6px",
cursor:"pointer"
}

};