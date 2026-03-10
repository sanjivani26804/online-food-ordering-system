import "../../styles/food.css";

export default function FoodCard({ item }) {
  return (
    <div className="food-card">
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}
