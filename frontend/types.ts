export interface Category {
  id: number;
  name: string;
  slug: string;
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
}
