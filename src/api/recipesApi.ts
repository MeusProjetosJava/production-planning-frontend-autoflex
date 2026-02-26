import { api } from "./api";
import type { RecipeCreateRequest, RecipeItem } from "../types/RecipeTypes";

export async function listRecipesByProduct(productId: number): Promise<RecipeItem[]> {
  const res = await api.get<RecipeItem[]>(`/recipes/product/${productId}`);
  return res.data;
}

export async function createRecipe(payload: RecipeCreateRequest): Promise<RecipeItem> {
  const res = await api.post<RecipeItem>("/recipes", payload);
  return res.data;
}

export async function deleteRecipe(id: number): Promise<void> {
  await api.delete(`/recipes/${id}`);
}