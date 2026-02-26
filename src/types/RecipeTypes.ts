export interface RecipeItem {
  id: number;
  productId: number;
  rawMaterialId: number;
  rawMaterialCode?: string;
  rawMaterialName?: string;
  quantityRequired: number;
}

export interface RecipeCreateRequest {
  productId: number;
  rawMaterialId: number;
  quantityRequired: number;
}