import { getProducts } from '../../lib/api';
import { ProductCard } from '../../components/ui/ProductCard';
import { Product } from '../../types';

export default async function ShopPage() {
  let products: Product[] = [];
  let error = null;

  try {
    products = await getProducts();
  } catch (e) {
    console.error('Error fetching products:', e);
    error = 'Не удалось загрузить товары. Убедитесь, что сервер бэкенда запущен.';
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Витрина</h1>
      
      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Ошибка! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      ) : products.length === 0 ? (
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
