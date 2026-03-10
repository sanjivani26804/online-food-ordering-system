import { useEffect, useState } from "react";
import api from "../../api/api";

export default function AdminOffers(){

const [title,setTitle] = useState("");
const [description,setDescription] = useState("");
const [offers,setOffers] = useState([]);

useEffect(()=>{
loadOffers();
},[]);

const loadOffers = async ()=>{
const res = await api.get("/admin/offers");
setOffers(res.data);
};

const createOffer = async ()=>{
await api.post("/admin/offers",{title,description});

setTitle("");
setDescription("");

loadOffers();
};

const deleteOffer = async (id)=>{

if(window.confirm("Delete this offer?")){

await api.delete(`/admin/offers/${id}`);

loadOffers();

}

};

return(

<div style={styles.container}>

{/* LEFT SIDE */}

<div style={styles.left}>

<h2>🎁 Manage Offers</h2>

<div style={styles.form}>

<input
placeholder="Offer Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={styles.input}
/>

<input
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
style={styles.input}
/>

<button style={styles.button} onClick={createOffer}>
Create Offer
</button>

</div>


<h3 style={{marginTop:"25px"}}>All Offers</h3>


{offers.map((offer)=>(
<div key={offer.id} style={styles.offerCard}>

<div style={styles.offerHeader}>

<div>
<h4>{offer.title}</h4>
<p>{offer.description}</p>
</div>

<button
style={styles.deleteBtn}
onClick={()=>deleteOffer(offer.id)}
>
Cancel
</button>

</div>

</div>
))}

</div>


{/* RIGHT SIDE IMAGE */}

<div style={styles.imageSection}>

<img
src="https://cdn-icons-png.flaticon.com/512/2331/2331970.png"
alt="Offers"
style={styles.image}
/>

<h3>Promotions</h3>

<p>
Create exciting discounts and offers to attract more customers.
</p>

</div>

</div>

);

}

const styles={

container:{
display:"flex",
gap:"40px"
},

left:{
flex:2
},

imageSection:{
flex:1,
textAlign:"center",
paddingTop:"40px"
},

image:{
width:"230px",
marginBottom:"20px"
},

form:{
display:"flex",
gap:"10px",
marginTop:"10px"
},

input:{
padding:"10px",
borderRadius:"10px",
border:"1px solid #ccc"
},

button:{
background:"#ff7a18",
border:"none",
color:"#fff",
padding:"10px 16px",
borderRadius:"10px",
cursor:"pointer"
},

offerCard:{
background:"#fff3cd",
padding:"20px",
borderRadius:"12px",
marginTop:"15px"
},

offerHeader:{
display:"flex",
justifyContent:"space-between",
alignItems:"center"
},

deleteBtn:{
background:"#ff4d4d",
color:"#fff",
border:"none",
padding:"8px 14px",
borderRadius:"8px",
cursor:"pointer"
}

};