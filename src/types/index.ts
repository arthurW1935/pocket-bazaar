export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  details: {
    name: string;
    address: string;
    phone: string;
  };
}

// Navigation Types
export type RootStackParamList = {
  Shop: undefined;
  ProductDetails: { product: Product };
  Cart: undefined;
  Checkout: undefined;
  History: undefined;
};