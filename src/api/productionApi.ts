import { api } from "./api";
import type { ProductionResponse } from "../types/ProductionTypes";

export async function getProductionPlan(): Promise<ProductionResponse> {
  const res = await api.get<ProductionResponse>("/production-plan");
  return res.data;
}