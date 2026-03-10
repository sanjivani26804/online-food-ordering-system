import api from "../api/api";

// GET all foods (Admin)
export const getAllFoods = async () => {
  try {
    return await api.get("/foods");
  } catch (error) {
    console.error("Failed to fetch foods", error);
    throw error;
  }
};

// ADD food
export const addFood = async (food) => {
  try {
    return await api.post("/foods", food);
  } catch (error) {
    console.error("Failed to add food", error);
    throw error;
  }
};

// DELETE food
export const deleteFood = async (id) => {
  try {
    return await api.delete(`/foods/${id}`);
  } catch (error) {
    console.error("Failed to delete food", error);
    throw error;
  }
};
