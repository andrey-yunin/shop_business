import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* О магазине */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">DjangoShop</h3>
            <p className="text-sm">
              Лучший магазин техники и электроники. Мы предлагаем качественные товары по доступным ценам.
            </p>
          </div>

          {/* Навигация */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Покупателям</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Каталог</Link></li>
              <li><Link href="/profile" className="hover:text-white transition-colors">Личный кабинет</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Корзина</Link></li>
              <li><Link href="/delivery" className="hover:text-white transition-colors">Доставка и оплата</Link></li>
            </ul>
          </div>

          {/* Информация */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Информация</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">О нас</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Контакты</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Публичная оферта</Link></li>
            </ul>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Контакты</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span>📍</span> г. Москва, ул. Примерная, 10
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span> +7 (999) 000-00-00
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span> support@djangoshop.ru
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          &copy; {new Date().getFullYear()} DjangoShop. Все права защищены.
        </div>
      </div>
    </footer>
  );
}