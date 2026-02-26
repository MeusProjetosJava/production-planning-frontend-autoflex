import { api } from "./api";
import type { RawMaterial, RawMaterialRequest } from "../types/RawMaterialTypes";

export async function listRawMaterials(): Promise<RawMaterial[]> {
  const res = await api.get<RawMaterial[]>("/raw-materials");
  return res.data;
}

export async function createRawMaterial(payload: RawMaterialRequest): Promise<RawMaterial> {
  const res = await api.post<RawMaterial>("/raw-materials", payload);
  return res.data;
}

export async function updateRawMaterial(id: number, payload: RawMaterialRequest): Promise<RawMaterial> {
  const res = await api.put<RawMaterial>(`/raw-materials/${id}`, payload);
  return res.data;
}

export async function deleteRawMaterial(id: number): Promise<void> {
  await api.delete(`/raw-materials/${id}`);
}