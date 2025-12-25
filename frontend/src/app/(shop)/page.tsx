import Link from 'next/link';
import { getProducts, getCategories } from '../../lib/api';
import { Product, PaginatedResponse, Category } from '../../../types';
import { AddToCartButton } from '../../components/ui/AddToCartButton';
import { CategorySidebar } from '../../components/ui/CategorySidebar';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ 
    q?: string; 
    page?: string; 
    category?: string;
    sort?: string;
  }>;
}) {
  const { q, page, category, sort } = await searchParams;
  const currentPage = page ? parseInt(page) : 1;

  const [data, categoriesData] = await Promise.all([
    getProducts(q, currentPage, category, undefined, undefined, sort),
    getCategories()
  ]);

  // Обработка данных категорий (на случай если API вернет пагинированный ответ)
  const categories = Array.isArray(categoriesData) ? categoriesData : (categoriesData as any).results || [];
  const products = data.results;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 flex-shrink-0">
          <CategorySidebar categories={categories} currentCategory={category} />
          
          {/* Блок сортировки */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mt-6">
            <h3 className="font-bold text-lg mb-4">Сортировка</h3>
            <form action="/" method="GET" className="space-y-4">
               {q && <input type="hidden" name="q" value={q} />}
               {category && <input type="hidden" name="category" value={category} />}
               
               <div>
                <select name="sort" defaultValue={sort} className="w-full border border-gray-300 rounded px-2 py-1 text-sm">
                  <option value="-created_at">Сначала новые</option>
                  <option value="price">Сначала дешевые</option>
                  <option value="-price">Сначала дорогие</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-gray-800 text-white py-2 rounded text-sm hover:bg-gray-700">
                Применить
              </button>
            </form>
          </div>
        </aside>

        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h1 className="text-3xl font-bold">Витрина товаров</h1>
            <form action="/" method="GET" className="flex gap-2 w-full sm:w-auto">
              {category && <input type="hidden" name="category" value={category} />}
              {sort && <input type="hidden" name="sort" value={sort} />}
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
                      <img src={product.image.startsWith('http') ? product.image : `http://localhost:8000${product.image}`} alt={product.name} className="object-cover w-full h-full" />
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

          {/* Пагинация */}
          <div className="mt-12 flex justify-center gap-4">
            {data.previous && (
              <Link
                href={`/?${new URLSearchParams({ 
                  ...(q ? { q } : {}), 
                  ...(category ? { category } : {}),
                  ...(sort ? { sort } : {}),
                  page: (currentPage - 1).toString() 
                })}`}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700"
              >
                &larr; Назад
              </Link>
            )}
            
            {data.next && (
              <Link
                href={`/?${new URLSearchParams({ 
                  ...(q ? { q } : {}), 
                  ...(category ? { category } : {}),
                  ...(sort ? { sort } : {}),
                  page: (currentPage + 1).toString() 
                })}`}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700"
              >
                Вперед &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}