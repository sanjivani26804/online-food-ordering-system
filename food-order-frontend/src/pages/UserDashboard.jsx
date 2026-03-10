import { Link, Outlet } from "react-router-dom";

export default function UserDashboard(){

  return(

    <div style={styles.container}>

      {/* Sidebar */}

      <div style={styles.sidebar}>

        <div style={styles.logoContainer}>

        <h2 style={styles.logo}>
          🍔 FoodNest
          </h2><p style={styles.tagline}onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
  onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
        Smart Food Ordering Platform
        </p>

      </div>

        <Link to="/user-dashboard/menu" style={styles.link}onMouseEnter=    {(e)=>e.currentTarget.style.background="#1f2937"}
        onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
          🍽 Menu
        </Link>

        <Link to="/user-dashboard/cart" style={styles.link}onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
        onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
          🛒 Cart
        </Link>

        <Link to="/user-dashboard/orders" style={styles.link}onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
  onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
          📦 Orders
        </Link>

        <Link to="/user-dashboard/offers" style={styles.link}onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
  onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
          🎁 Offers
        </Link>

        <Link to="/user-dashboard/ai" style={styles.link}onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
  onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
          🤖 AI Assistant
        </Link>

        <Link to="/user-dashboard/profile" style={styles.link}onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
  onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
          👤 Profile
        </Link>

        <Link to="/user-dashboard/about" style={styles.link}onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
  onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}>
          ℹ️ About us
        </Link>

      </div>


      {/* Main Content */}

      <div style={styles.content}>

        {/* Nested pages like Menu, Cart, Orders etc */}

        <Outlet/>

      </div>

    </div>

  );

}

const styles = {

  container:{
    display:"flex",
    minHeight:"100vh"
  },

  sidebar:{
    width:"220px",
    background:"#0f172a",
    color:"#fff",
    padding:"20px",
    display:"flex",
    flexDirection:"column",
    gap:"10px"
  },

  link:{
    color:"#fff",
    textDecoration:"none",
    padding:"10px",
    borderRadius:"8px"
  },

  content:{
    flex:1,
    padding:"20px",
    background:"#f8fafc"
  }

};