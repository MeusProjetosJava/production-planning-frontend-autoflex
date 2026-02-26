export interface Product {
  id: number;
  code: string;
  name: string;
  price: number;
}

export interface ProductRequest {
  code: string;
  name: string;
  price: number;
}
