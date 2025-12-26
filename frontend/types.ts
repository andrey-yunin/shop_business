export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: number;
  image: string;
}

export interface Product {
  id: number;
  category: Category | number;
  name: string;
  slug: string;
  description: string;
  price: string;
  stock: number;
  created_at: string;
  updated_at: string;
  image?: string | null;
  images: ProductImage[];
}

export interface OrderItem {
  product: number; // ID продукта
  quantity: number;
}

export interface Order {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  address: string;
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
