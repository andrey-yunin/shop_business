export interface Category {
  id: number;
  name: string;
  slug: string;
  children?: Category[];
}

export interface ProductImage {
  id: number;
  image: string;
}

export interface Product {
  id: number;
  category: number | Category;
  name: string;
  slug: string;
  description: string;
  price: string;
  stock: number;
  created_at?: string;
  updated_at?: string;
  image?: string | null;
  images?: ProductImage[];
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
  created_at: string;
  paid: boolean;
  status: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
