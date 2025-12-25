'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function UserMenu() {
  const [username, setUsername] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  if (!mounted) return null;

  if (!username) {
    return (
      <div className="flex items-center gap-4">
        <Link href="/login" className="text-gray-600 hover:text-blue-600 font-medium">
          Войти
        </Link>
        <Link
          href="/register"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Регистрация
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <Link href="/profile" className="text-gray-900 font-medium hover:text-blue-600">
        Привет, {username}
      </Link>
      <button
        onClick={() => {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('username');
          window.location.href = '/login';
        }}
        className="text-red-600 hover:text-red-700 text-sm font-medium"
      >
        Выход
      </button>
    </div>
  );
}