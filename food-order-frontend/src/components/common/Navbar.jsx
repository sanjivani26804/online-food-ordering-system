import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      {/* Logo */}
      <div style={styles.logo}>
      
      </div>

      {/* Links */}
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
      </div>
    </nav>
  );
}

const styles = {
  
  logo: {
    color: "#ffffff",
    fontSize: "1.6rem",
    fontWeight: "700",
    fontFamily: "'Poppins', sans-serif",
    letterSpacing: "0.5px"
  },

  links: {
    display: "flex",
    gap: "24px"
  },

  link: {
    color: "#f5f5f5",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: "500",
    fontFamily: "'Inter', sans-serif",
    transition: "color 0.2s ease"
  },

  navLinks:{
display:"flex",
gap:"20px",
position:"absolute",
right:"40px"   // keeps Login & Register on right
},

navbar:{
position:"absolute",
top:0,
left:0,
width:"100%",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"20px 80px",   // increased padding
background:"transparent",
zIndex:10
},






hero:{
height:"100vh",
backgroundImage:
"linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
backgroundSize:"cover",
backgroundPosition:"center",
display:"flex",
alignItems:"center",
paddingLeft:"80px",
color:"white"
},

overlay:{
position:"absolute",
top:0,
left:0,
width:"100%",
height:"100%",
background:"linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.3))"
},

heroText:{
position:"relative",
zIndex:2
}

};