import { useState } from "react";
import { addFood } from "../../services/adminFoodService";

export default function AddFoodForm({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price) {
      alert("Food name and price are required");
      return;
    }

    await addFood({
      name,
      price,
      imageUrl
    });

    setName("");
    setPrice("");
    setImageUrl("");
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        style={styles.input}
        type="text"
        placeholder="🍕 Food Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        style={styles.input}
        type="number"
        placeholder="💰 Price (₹)"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        style={styles.input}
        type="text"
        placeholder="🖼 Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <button type="submit" style={styles.button}>
        ➕ Add Food
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: "12px",
    marginBottom: "25px",
    flexWrap: "wrap",
    background: "#ffffff",
    padding: "16px",
    borderRadius: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
  },

  input: {
    flex: "1",
    minWidth: "180px",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "15px",
    outline: "none",
    fontWeight: "500"
  },

  button: {
    background: "#fc8019",
    color: "#fff",
    border: "none",
    padding: "12px 22px",
    borderRadius: "12px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer"
  }
};
