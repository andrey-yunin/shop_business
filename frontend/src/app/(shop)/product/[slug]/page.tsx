import { getProduct } from '../../../../lib/api';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AddToCartButton } from '../../../../components/ui/AddToCartButton';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  let product;

  try {
    product = await getProduct(slug);
  } catch (error) {
    console.error(`Ошибка при загрузке товара "${slug}":`, error);
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline flex items-center gap-2">
          &larr; Назад к списку
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        {/* Изображение товара */}
        <div className="bg-gray-50 rounded-lg aspect-square flex items-center justify-center text-gray-300 overflow-hidden relative">
          {product.image ? (
            <img
              src={product.image.startsWith('http') ? product.image : `http://localhost:8000${product.image}`}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-8xl">📦</span>
          )}
        </div>

        {/* Информация о товаре */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          
          <div className="text-3xl font-bold text-blue-600 mb-6 mt-2">
            {Number(product.price).toLocaleString('ru-RU')} ₽
          </div>
          
          <div className="prose max-w-none mb-8 text-gray-600 flex-grow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Описание</h3>
            <p>{product.description}</p>
          </div>

          <div className="border-t border-gray-100 pt-6 mt-auto">
            <div className="flex items-center justify-between mb-4">
               <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {product.stock > 0 ? `● В наличии: ${product.stock} шт.` : '● Нет в наличии'}
              </span>
            </div>

            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}