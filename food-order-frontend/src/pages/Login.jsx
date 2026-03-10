import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [role,setRole] = useState("USER");

const navigate = useNavigate();

const handleLogin = async(e)=>{
e.preventDefault();

try{

if(role === "ADMIN"){

await axios.post(
"http://localhost:8080/api/admin/login",
{email,password}
);

alert("Admin Login Successful 🎉");
navigate("/admin-dashboard");

}

else{

await axios.post(
"http://localhost:8080/api/auth/login",
{email,password}
);

localStorage.setItem("userEmail",email);

alert("User Login Successful 🎉");
navigate("/user-dashboard");

}

}catch(err){

alert("Invalid Credentials ❌");

}

};

return(

<div style={styles.page}>

<form style={styles.card} onSubmit={handleLogin}>

<h2>Create Login</h2>

<input
style={styles.input}
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
style={styles.input}
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>
<select
value={role}
onChange={(e)=>setRole(e.target.value)}
style={styles.select}
>
<option value="USER">User</option>
<option value="ADMIN">Admin</option>
</select>

<button type="submit" style={styles.button}>
Login
</button>

<p style={{marginTop:"12px"}}>

Don’t have an account?{" "}

<span
style={{color:"#ff7a18",cursor:"pointer"}}
onClick={()=>navigate("/register")}
>

Register

</span>

</p>

</form>

</div>

);

}

const styles={

page:{
minHeight:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",

backgroundImage:"url('https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L2lzMTYwNjItaW1hZ2Uta3d2eWZrd3IuanBn.jpg')",
backgroundSize:"cover",
backgroundPosition:"center"
},

card:{
background:"rgba(0,0,0,0.45)",   // more transparent
padding:"40px",
borderRadius:"18px",
width:"340px",
display:"flex",
flexDirection:"column",
gap:"14px",
color:"#fff",
backdropFilter:"blur(10px)",
boxShadow:"0 8px 25px rgba(0,0,0,0.4)"
},

select:{
padding:"12px",
borderRadius:"10px",
border:"none"
},

input:{
padding:"12px",
borderRadius:"10px",
border:"none",
outline:"none"
},

button:{
padding:"12px",
borderRadius:"10px",
border:"none",
background:"#ff7a18",
color:"#fff",
cursor:"pointer",
fontWeight:"bold",
fontSize:"15px"
}

};