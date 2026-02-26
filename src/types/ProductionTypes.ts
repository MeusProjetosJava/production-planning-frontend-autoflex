export interface ProductionItem {
  productId: number;
  productCode: string;
  productName: string;
  quantityToProduce: number;
  unitPrice: number;
  totalValue: number;
}

export interface ProductionResponse {
  items: ProductionItem[];
  overallTotalValue: number;
}
