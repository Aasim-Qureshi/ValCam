import { api } from "@/services/api/client";

export const getProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};
