import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile(){

const [email,setEmail] = useState("");
const navigate = useNavigate();

useEffect(()=>{

const storedEmail = localStorage.getItem("userEmail");

if(storedEmail){
setEmail(storedEmail);
}

},[]);



const handleLogout = () => {

localStorage.removeItem("userEmail");

navigate("/login");

};

return(

<div style={styles.container}>

<div style={styles.card}>

<h2>👤 Profile</h2>

<p><b>Email:</b> {email}</p>

<button onClick={handleLogout} style={styles.button}>
Logout
</button>

</div>

</div>

);

}

const styles={

container:{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"80vh"
},

card:{
background:"#fff",
padding:"30px",
borderRadius:"15px",
boxShadow:"0 5px 20px rgba(0,0,0,0.1)",
textAlign:"center",
width:"300px"
},

button:{
marginTop:"15px",
padding:"10px 20px",
background:"#ff7a18",
color:"#fff",
border:"none",
borderRadius:"8px",
cursor:"pointer"
}

};