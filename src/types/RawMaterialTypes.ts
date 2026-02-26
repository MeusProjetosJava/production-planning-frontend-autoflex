export interface RawMaterial {
  id: number;
  code: string;
  name: string;
  stockQuantity: number; // ajuste se no seu backend estiver diferente
}

export interface RawMaterialRequest {
  code: string;
  name: string;
  stockQuantity: number;
}