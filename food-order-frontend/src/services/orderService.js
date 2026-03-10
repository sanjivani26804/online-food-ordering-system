import api from "../api/api";

export const placeOrder = (order) =>
  api.post("/orders", order);

export const getUserOrders = (userId) =>
  api.get(`/orders/user/${userId}`);

export const deleteOrder = (id) =>
  api.delete(`/orders/${id}`);

export const payOrder = (id) =>
  api.put(`/orders/pay/${id}`);

export const cancelOrder = (orderId) =>
  api.put(`/orders/${orderId}/cancel`);
