'use client';

import Link from 'next/link';
import { useCartStore } from '../../../store/cart';
import { useEffect, useState } from 'react';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const [mounted, setMounted] = useState(false);

  // Предотвращаем гидратацию на сервере (так как localStorage доступен только на клиенте)
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Корзина</h1>

      {items.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
          <p className="text-gray-500 mb-4 text-lg">Ваша корзина пуста</p>
          <Link href="/" className="text-blue-600 hover:underline font-medium">
            Перейти к покупкам &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex gap-4 items-center">
                <div className="w-20 h-20 bg-gray-100 rounded-md flex items-center justify-center text-2xl flex-shrink-0">
                  📦
                </div>
                <div className="flex-grow">
                  <Link href={`/product/${item.slug}`} className="font-medium text-gray-900 hover:text-blue-600">
                    {item.name}
                  </Link>
                  <div className="text-sm text-gray-500">{Number(item.price).toLocaleString('ru-RU')} ₽</div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
                  >
                    +
                  </button>
                </div>

                <button 
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 p-2"
                  title="Удалить"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-fit">
            <h2 className="text-xl font-bold mb-4">Итого</h2>
            <div className="flex justify-between mb-6 text-lg">
              <span>Сумма:</span>
              <span className="font-bold">{totalPrice().toLocaleString('ru-RU')} ₽</span>
            </div>
            <Link href="/checkout" className="block w-full text-center bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-bold shadow-md">
              Оформить заказ
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}