export default function AboutUs() {

  return (
    <div style={styles.container}>

      {/* ABOUT SECTION */}

      <div style={styles.section}>

        <div style={styles.textBox}>

          <h1 style={styles.heading}>INDUSTRY PIONEER</h1>

          <p style={styles.text}>
            FoodNest is a modern online food ordering platform designed to make ordering food quick, easy, and convenient. Our application allows users to explore a variety of delicious food items, add them to their cart, and place orders seamlessly from anywhere.
          </p>

          <p style={styles.text}>
            The platform provides a smooth experience with features like an interactive menu, smart cart management, order tracking, and an AI-powered food assistant to help users discover meals easily.
            </p>

          <p style={styles.text}>
            Our goal is to connect people with their favorite meals through a simple and efficient digital platform. FoodNest focuses on delivering a fast, user-friendly, and reliable food ordering experience for everyone.
          </p>

        </div>

        <div style={styles.imageBox}>
          <img
            src="https://wabstalk.com/wp-content/uploads/2018/06/Food-Drink.jpg"
            alt="Food"
            style={styles.image}
          />
        </div>

      </div>


      {/* PARTNERS STATS */}

      <div style={styles.statsSection}>

        <div style={styles.statBox}>
          <h2>1000+</h2>
          <p>Orders Delivered</p>
        </div>

        <div style={styles.statBox}>
          <h2>100+</h2>
          <p>Restaurant Partners</p>
        </div>

        <div style={styles.statBox}>
          <h2>150+</h2>
          <p>Delivery Partners</p>
        </div>

        <div style={styles.statBox}>
          <h2>30+</h2>
          <p>Cities Served</p>
        </div>

      </div>


      {/* CONTACT SECTION */}

      <div style={styles.contactSection}>

        <h2>Contact Us</h2>

        <p>If you have any questions or suggestions, feel free to contact us.</p>

        <div style={styles.contactList}>

          <p>📧 Email: support@foodnest.com</p>

          <p>📱 Phone: +91 9876543210</p>

          <p>📍 Address: Pune, Maharashtra, India</p>

          <p>📷 Instagram: @foodnest_official</p>

          <p>🌐 Website: www.foodnest.com</p>

        </div>

      </div>

    </div>
  );
}


const styles = {

  container:{
    padding:"60px",
    background:"#f8fafc"
  },

  section:{
    display:"flex",
    alignItems:"center",
    justifyContent:"space-between",
    maxWidth:"1100px",
    margin:"auto",
    gap:"40px"
  },

  textBox:{
    flex:1
  },

  heading:{
    fontSize:"40px",
    fontWeight:"bold",
    marginBottom:"20px"
  },

  text:{
    fontSize:"16px",
    lineHeight:"1.7",
    marginBottom:"12px",
    color:"#475569"
  },

  imageBox:{
    flex:1
  },

  image:{
    width:"100%",
    borderRadius:"16px"
  },


  /* PARTNERS */

  statsSection:{
    display:"flex",
    justifyContent:"space-around",
    marginTop:"80px",
    background:"#ffffff",
    padding:"40px",
    borderRadius:"12px",
    boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
  },

  statBox:{
    textAlign:"center"
  },


  /* CONTACT */

  contactSection:{
    marginTop:"80px",
    textAlign:"center",
    background:"#ffffff",
    padding:"40px",
    borderRadius:"12px",
    boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
  },

  contactList:{
    marginTop:"20px",
    lineHeight:"2"
  }

};