import { getProducts } from '../../lib/api';
import { ProductCard } from '../../components/ui/ProductCard';

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Витрина</h1>
      
      {products.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          Товары не найдены. Проверьте подключение к API или запустите seed.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}