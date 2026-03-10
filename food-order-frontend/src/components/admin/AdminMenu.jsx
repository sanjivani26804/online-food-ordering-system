import { useEffect, useState } from "react";
import { getAllFoods, deleteFood } from "../../services/adminFoodService";
import AddFoodForm from "./AddFoodForm";

export default function AdminMenu() {
  const [foods, setFoods] = useState([]);

  const loadFoods = async () => {
    const res = await getAllFoods();
    setFoods(res.data);
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this food item?")) return;
    await deleteFood(id);
    loadFoods();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🍽️ Manage Menu</h2>
      
      <AddFoodForm onAdd={loadFoods} />

      <div style={styles.list}>
        {foods.map((food) => (
          <div key={food.id} style={styles.card}>
            <img
              src={food.imageUrl}
              alt={food.name}
              style={styles.img}
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1601924582975-7e0d3f8a1b47";
              }}
            />

            <div style={styles.info}>
              <h4 style={styles.foodName}>{food.name}</h4>
              <p style={styles.price}>₹ {food.price}</p>
            </div>

            <button
              title="Delete food"
              onClick={() => handleDelete(food.id)}
              style={styles.delBtn}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "10px 20px"
  },

  heading: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "4px"
  },

  subHeading: {
    color: "#777",
    fontSize: "14px",
    marginBottom: "20px"
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },

  card: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#ffffff",
    padding: "14px 18px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transition: "transform 0.15s ease"
  },

  img: {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "12px",
    marginRight: "15px"
  },

  info: {
    flex: 1
  },

  foodName: {
    margin: 0,
    fontSize: "17px",
    fontWeight: "600"
  },

  price: {
    margin: "6px 0 0",
    color: "#fc8019",
    fontWeight: "600"
  },

  delBtn: {
    background: "#fff0f0",
    border: "none",
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    fontSize: "16px",
    cursor: "pointer",
    color: "#ff4d4f",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }
};
