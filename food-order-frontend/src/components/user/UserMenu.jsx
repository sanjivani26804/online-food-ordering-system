import { useEffect, useState } from "react";
import { getAllFood } from "../../services/foodService";
import { addToCart } from "../../utils/cartUtils";

export default function UserMenu() {
  const [food, setFood] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllFood()
      .then(res => {
        setFood(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load menu");
        setLoading(false);
      });
  }, []);

  // 🔹 Loading state
  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading menu...</p>;
  }

  // 🔹 Error state
  if (error) {
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  }

  // 🔹 No food found
  if (food.length === 0) {
    return <p style={{ textAlign: "center" }}>No food items available</p>;
  }

  return (
    <>
      <h3 style={{ marginBottom: "15px", textAlign: "center" }}>

      </h3>

      <div style={styles.grid}>
        {food.map(item => (
          <div key={item.id} style={styles.card}>
            <img
              src={
                item.imageUrl ||
                "https://images.unsplash.com/photo-1601924582975-7e0d3f8a1b47"
              }
              alt={item.name}
              style={styles.image}
            />

            <div style={styles.info}>
              <h4>{item.name}</h4>
              <p style={styles.price}>₹ {item.price}</p>

              <button
                style={styles.button}
                onClick={() => {
                  addToCart(item);
                  alert(`${item.name} added to cart`);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px"
  },
  card: {
    background: "#ffffff",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
    cursor: "pointer"
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover"
  },
  info: {
    padding: "15px",
    textAlign: "center"
  },
  price: {
    color: "#fc8019",
    fontWeight: "bold",
    margin: "8px 0"
  },
  button: {
    background: "#fc8019",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};
