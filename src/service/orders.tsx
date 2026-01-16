import api from "../api/api";
import type { Order, OrderStatus } from "../type/order";



export const getOrders = async () => {
  const res = await api.get("/orders");
  return res.data;
};


export const getOrderById = async (id: string) => {
  const res = await api.get(`/orders/${id}`);
  return res.data;
};




export const updateOrderStatus = async (
  id: string,
  status: OrderStatus
): Promise<Order> => {
  const { data } = await api.put(`/orders/${id}`, {
    status,
    updatedAt: new Date().toISOString(),
  });
  return data;
};


export const deleteOrder = async (id: string) => {
  const res = await api.delete(`/orders/${id}`);
  return res.data;
};
