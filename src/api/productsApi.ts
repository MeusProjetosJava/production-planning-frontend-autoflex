import { api } from "./api";
import type { Product, ProductRequest } from "../types/ProductTypes";

export async function listProducts(): Promise<Product[]> {
  const res = await api.get<Product[]>("/products");
  return res.data;
}

export async function createProduct(payload: ProductRequest): Promise<Product> {
  const res = await api.post<Product>("/products", payload);
  return res.data;
}

export async function updateProduct(
  id: number,
  payload: ProductRequest,
): Promise<Product> {
  const res = await api.put<Product>(`/products/${id}`, payload);
  return res.data;
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/products/${id}`);
}
