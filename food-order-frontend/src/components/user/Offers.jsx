import { useEffect, useState } from "react";
import axios from "axios";

export default function Offers(){

const [offers,setOffers] = useState([]);

useEffect(()=>{

axios.get("http://localhost:8080/api/admin/offers")
.then((res)=>{
setOffers(res.data);
});

},[]);

return(

<div style={styles.container}>

{/* LEFT SIDE OFFERS */}

<div style={styles.offersSection}>

<h2>🎁 Available Offers</h2>

{offers.length === 0 ? (

<p>No offers available</p>

) : (

offers.map((offer)=>(
<div key={offer.id} style={styles.card}>

<h3>{offer.title}</h3>
<p>{offer.description}</p>

</div>
))

)}

</div>


{/* RIGHT SIDE IMAGE */}

<div style={styles.imageContainer}>

<img
src="https://cdn-icons-png.flaticon.com/512/2331/2331970.png"
alt="Offers"
style={styles.image}
/>

<h3>Special Discounts</h3>

<p style={styles.text}>
Enjoy exciting deals and save money on your favorite food items.
</p>

</div>

</div>

);

}

const styles={

container:{
display:"flex",
gap:"80px",
justifyContent:"center",
alignItems:"flex-start",
marginTop:"30px"
},

offersSection:{
width:"600px"
},

card:{
background:"#fff3cd",
padding:"20px",
borderRadius:"10px",
marginBottom:"15px",
border:"1px solid #ffeeba"
},

imageContainer:{
display:"flex",
flexDirection:"column",
alignItems:"center",
width:"250px"
},

image:{
width:"180px"
},

text:{
textAlign:"center",
maxWidth:"220px"
}

};