import api from "../api/api";

// ✅ correct endpoint
export const getAllFood = () => api.get("/foods");
