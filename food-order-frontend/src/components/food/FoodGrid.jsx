import FoodCard from "./FoodCard";

export default function FoodGrid({ food }) {
  return (
    <div className="food-grid">
      {food.map(item => (
        <FoodCard key={item.id} item={item} />
      ))}
    </div>
  );
}
