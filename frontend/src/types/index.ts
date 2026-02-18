export interface ProductImage {
  id: number;
  image: string;
}

export interface CategoryBrief {
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  stock: number;
  image: string | null;
  images: ProductImage[];
  category: CategoryBrief;
}

export interface Category extends CategoryBrief {
  id: number;
  parent: number | null;
  children: Category[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderItemData {
  product_id: number;
  quantity: number;
}

export interface OrderData {
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  postal_code: string;
  city: string;
  items: OrderItemData[];
}