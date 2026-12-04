export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  cart: ProductCart[];
  role: string;
}

export interface ProductCart {
  productId: string;
  quantity: number;
}
