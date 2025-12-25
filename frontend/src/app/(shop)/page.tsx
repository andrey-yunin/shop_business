import Link from 'next/link';
import { getProducts } from '../../lib/api';
import { Product } from '../../../types';
import { AddToCartButton } from '../../components/ui/AddToCartButton';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products: Product[] = await getProducts(q);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold">Витрина товаров</h1>
        <form action="/" method="GET" className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Поиск товаров..."
            className="border border-gray-300 rounded-md px-3 py-2 w-full sm:w-64"
          />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Найти
          </button>
        </form>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white h-full flex flex-col">
            <Link href={`/product/${product.slug}`} className="group flex-grow">
              <div className="aspect-square bg-gray-100 rounded-md mb-4 flex items-center justify-center overflow-hidden relative">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
                ) : (
                  <span className="text-4xl">📦</span>
                )}
              </div>
              <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-600">{product.name}</h2>
              <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
            </Link>
            
            <div className="mt-auto pt-4 flex flex-col gap-3 border-t border-gray-100">
              <div className="text-xl font-bold text-blue-600">
                {Number(product.price).toLocaleString('ru-RU')} ₽
              </div>
              <AddToCartButton product={product} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}