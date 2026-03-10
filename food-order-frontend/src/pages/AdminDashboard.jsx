import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AdminDashboard() {

  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (

    <div style={styles.container}>

      {/* ===== Sidebar ===== */}
      <div style={styles.sidebar}>

      

        <Link
          to="/admin-dashboard"
          style={styles.link}
          onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
          onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}
        >
         
          🍔 Menu
        </Link>

        <Link
          to="/admin-dashboard/orders"
          style={styles.link}
          onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
          onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}
        >
          📦 Orders
        </Link>

        <Link
          to="/admin-dashboard/users"
          style={styles.link}
          onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
          onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}
        >
          👥 Users
        </Link>

        <Link
        to="/admin-dashboard/offers"
        style={styles.link}
        >
        🎁 Offers
        </Link>

        <div
          style={styles.link}
          onClick={()=>setShowLogout(true)}
          onMouseEnter={(e)=>e.currentTarget.style.background="#1f2937"}
          onMouseLeave={(e)=>e.currentTarget.style.background="transparent"}
        >
          🚪 Logout
        </div>

      </div>

      {/* ===== Main Content ===== */}
      <div style={styles.content}>
        <Outlet/>
      </div>

      {/* ===== Logout Modal ===== */}
      {showLogout && (

        <div style={styles.modal}>

          <div style={styles.modalCard}>

            <h3>Logout Confirmation</h3>
            <p>Are you sure you want to logout?</p>

            <div style={styles.modalButtons}>

              <button
                style={styles.cancelBtn}
                onClick={()=>setShowLogout(false)}
              >
                Cancel
              </button>

              <button
                style={styles.logoutBtn}
                onClick={logout}
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

const styles = {

  container:{
    display:"flex",
    height:"100vh",
    background:"#f5f6fa"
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

  logo:{
    marginBottom:"20px"
  },

  link:{
    padding:"12px",
    borderRadius:"8px",
    textDecoration:"none",
    color:"#fff",
    cursor:"pointer",
    transition:"0.3s"
  },

  content:{
    flex:1,
    padding:"30px",
    overflowY:"auto"
  },

  modal:{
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

  modalCard:{
    background:"#fff",
    padding:"30px",
    borderRadius:"12px",
    textAlign:"center",
    width:"300px"
  },

  modalButtons:{
    display:"flex",
    justifyContent:"space-between",
    marginTop:"20px"
  },

  cancelBtn:{
    padding:"10px 15px",
    border:"none",
    background:"#ccc",
    borderRadius:"6px",
    cursor:"pointer"
  },

  logoutBtn:{
    padding:"10px 15px",
    border:"none",
    background:"#ef4444",
    color:"#fff",
    borderRadius:"6px",
    cursor:"pointer"
  }

};