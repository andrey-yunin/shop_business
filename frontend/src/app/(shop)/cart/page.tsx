'use client';

import Link from 'next/link';
import { useCartStore } from '../../../store/cart';

export default function CartPage() {
  const { items, removeFromCart, increaseQuantity, decreaseQuantity, totalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold mb-4">Ваша корзина пуста</h1>
        <p className="text-gray-600 mb-8">Но это легко исправить! Перейдите в каталог и выберите что-нибудь интересное.</p>
        <Link href="/" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Перейти к покупкам
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Корзина</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Список товаров */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 flex gap-4 items-center shadow-sm">
              {/* Изображение */}
              <div className="w-24 h-24 bg-gray-100 rounded-md flex-shrink-0 flex items-center justify-center overflow-hidden">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl">📦</span>
                )}
              </div>

              {/* Информация */}
              <div className="flex-grow">
                <Link href={`/product/${item.slug}`} className="text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors">
                  {item.name}
                </Link>
                <div className="text-gray-500 text-sm mt-1">
                  Цена: <span className="font-semibold text-gray-900">{Number(item.price).toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Доступно: {item.stock} шт.
                </div>
              </div>

              {/* Управление количеством */}
              <div className="flex flex-col items-end gap-3">
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-600"
                    aria-label="Уменьшить количество"
                  >
                    −
                  </button>
                  <div className="w-10 h-8 flex items-center justify-center bg-white font-medium text-gray-900 border-x border-gray-300">
                    {item.quantity}
                  </div>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    disabled={item.quantity >= item.stock}
                    className="w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Увеличить количество"
                  >
                    +
                  </button>
                </div>
                
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-red-500 hover:text-red-700 hover:underline transition-colors"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Итого */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm sticky top-4">
            <h2 className="text-xl font-bold mb-4 text-gray-900">Сумма заказа</h2>
            
            <div className="space-y-2 mb-4 text-gray-600">
              <div className="flex justify-between">
                <span>Товары ({items.reduce((acc, item) => acc + item.quantity, 0)} шт.)</span>
                <span>{totalPrice().toLocaleString('ru-RU')} ₽</span>
              </div>
              <div className="flex justify-between">
                <span>Доставка</span>
                <span className="text-green-600">Бесплатно</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6 flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Итого:</span>
              <span className="text-2xl font-bold text-blue-600">{totalPrice().toLocaleString('ru-RU')} ₽</span>
            </div>

            <Link
              href="/checkout"
              className="block w-full bg-green-600 text-white text-center py-3 rounded-lg hover:bg-green-700 transition-colors font-bold shadow-md active:scale-95 transform"
            >
              Перейти к оформлению
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}