'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Order } from '../../../../types';
import Link from 'next/link';

const STATUS_MAP: Record<string, string> = {
  new: 'Новый',
  processing: 'В обработке',
  shipped: 'Отправлен',
  completed: 'Выполнен',
  canceled: 'Отменен',
};

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-100 text-blue-800',
  processing: 'bg-yellow-100 text-yellow-800',
  shipped: 'bg-purple-100 text-purple-800',
  completed: 'bg-green-100 text-green-800',
  canceled: 'bg-red-100 text-red-800',
};

export default function ProfilePage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('access_token');
      
      if (!token) {
        router.push('/login');
        return;
      }

      try {
        // Запрос к API заказов с токеном авторизации
        const res = await fetch('http://localhost:8000/api/orders/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) {
          if (res.status === 401) {
             // Токен протух или невалиден
             localStorage.removeItem('access_token');
             router.push('/login');
             return;
          }
          throw new Error('Не удалось загрузить историю заказов');
        }

        const data = await res.json();
        setOrders(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [router]);

  if (loading) return <div className="container mx-auto px-4 py-8">Загрузка...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Личный кабинет</h1>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold mb-4">История заказов</h2>
        
        {error && <div className="text-red-500 mb-4">{error}</div>}

        {orders.length === 0 ? (
          <p className="text-gray-500">У вас пока нет заказов.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-md p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-medium">Заказ #{order.id}</span>
                    <span className="text-gray-500 text-sm ml-2">
                      от {new Date(order.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs mr-2 ${STATUS_COLORS[order.status] || 'bg-gray-100'}`}>
                    {STATUS_MAP[order.status] || order.status}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs ${order.paid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {order.paid ? 'Оплачен' : 'Ожидает оплаты'}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  <p>Адрес доставки: {order.city}, {order.address}</p>
                  <p>Товаров: {order.items.length}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}