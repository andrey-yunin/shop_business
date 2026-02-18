'use client';

import { Product } from '../../types';
import { useCartStore } from '../../store/cart';

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <button
      onClick={() => addToCart(product)}
      disabled={product.stock === 0}
      className="w-full bg-blue-600 text-white py-4 px-8 rounded-lg hover:bg-blue-700 transition-colors font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95 transform"
    >
      {product.stock > 0 ? 'Добавить в корзину' : 'Нет в наличии'}
    </button>
  );
}