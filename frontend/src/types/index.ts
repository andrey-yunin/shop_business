export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  category: number;
  name: string;
  slug: string;
  description: string;
  price: string;
  stock: number;
  created_at?: string;
  updated_at?: string;
}

export interface OrderItem {
  product: number;
  quantity: number;
}

export interface Order {
  id?: number;
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  postal_code: string;
  city: string;
  items: OrderItem[];
}
