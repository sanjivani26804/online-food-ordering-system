export default function Home() {
  return (
    <div style={styles.hero}>
      {/* Dark Gradient Overlay */}
      <div style={styles.overlay} />

      {/* Hero Content */}
      <div style={styles.content}>
        <h1 style={styles.title}>
          Delicious Food,<br />Delivered Fast
        </h1>

        <p style={styles.subtitle}>
          Hot • Fresh • Paneer Specials Delivered To Your Door
        </p>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    height: "100vh",
    width: "100%",
    margin: 0,
    padding: 0,
    backgroundImage:
      "url('https://thumbs.dreamstime.com/b/colorful-grilled-paneer-tikka-skewers-bell-peppers-onions-dark-slate-background-garnished-fresh-cilantro-leaves-392356744.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    position: "relative",
    display: "flex",
    alignItems: "center"
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%)"
  },

  content: {
    position: "relative",
    zIndex: 2,
    paddingLeft: "80px",
    color: "#fff",
    maxWidth: "650px"
  },

  title: {
    fontSize: "52px",
    fontWeight: "700",
    lineHeight: "1.2",
    marginBottom: "18px",
    fontFamily: "'Poppins', sans-serif",
    letterSpacing: "0.5px"
  },

  subtitle: {
    fontSize: "18px",
    fontWeight: "400",
    opacity: 0.9,
    fontFamily: "'Inter', sans-serif"
  }
};
