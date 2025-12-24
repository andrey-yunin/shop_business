import Link from 'next/link';
import { CartBadge } from '../../components/ui/CartBadge';
import UserMenu from '../../components/ui/UserMenu';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            DjangoShop
          </Link>
          <nav className="flex items-center gap-4">
            <UserMenu />
            <CartBadge />
          </nav>
        </div>
      </header>
      
      <main className="flex-grow bg-gray-50">
        {children}
      </main>

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          &copy; {new Date().getFullYear()} DjangoShop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}