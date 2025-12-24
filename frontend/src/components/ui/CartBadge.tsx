'use client';

import Link from 'next/link';
import { useCartStore } from '../../store/cart';
import { useEffect, useState } from 'react';

export function CartBadge() {
  const items = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Link href="/cart" className="text-gray-600 hover:text-gray-900 font-medium">
        Корзина
      </Link>
    );
  }

  const count = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Link href="/cart" className="text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1">
      Корзина
      {count > 0 && (
        <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
          {count}
        </span>
      )}
    </Link>
  );
}