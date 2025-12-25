import Link from 'next/link';
import { CartBadge } from '../../components/ui/CartBadge';
import UserMenu from '../../components/ui/UserMenu';
import { Footer } from '../../components/ui/Footer';
import { ContactWidget } from '../../components/ui/ContactWidget';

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

      <Footer />
      <ContactWidget />
    </div>
  );
}