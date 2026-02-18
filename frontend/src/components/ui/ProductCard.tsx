'use client';

import Link from 'next/link';
import { Product } from '../../types';
import { useCartStore } from '../../store/cart';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="group border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all bg-white flex flex-col h-full">
      <Link href={`/product/${product.slug}`} className="block mb-4">
        <div className="aspect-square bg-gray-100 rounded-md flex items-center justify-center text-gray-400 mb-4 group-hover:bg-gray-50 transition-colors">
           {/* В будущем здесь будет <Image /> */}
           <span className="text-4xl">📦</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
      </Link>
      
      <div className="mt-auto">
        <div className="flex items-center justify-between mb-4">
           <span className="text-2xl font-bold text-gray-900">{Number(product.price).toLocaleString('ru-RU')} ₽</span>
        </div>
        
        <button 
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium active:scale-95 transform disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
        >
          {product.stock > 0 ? 'В корзину' : 'Нет в наличии'}
        </button>
      </div>
    </div>
  );
}