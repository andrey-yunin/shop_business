import { getProduct } from '../../../../lib/api';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product } from '../../../../types/index';
import { AddToCartButton } from '../../../../components/ui/AddToCartButton';
import { ProductGallery } from '../../../../components/ui/ProductGallery';
import { Metadata } from 'next';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const product = await getProduct(slug);

    if (!product) {
      return {
        title: 'Товар не найден | DjangoShop',
      };
    }

    return {
      title: `${product.name} | DjangoShop`,
      description: product.description?.slice(0, 160) || `Купить ${product.name} по выгодной цене.`,
      openGraph: {
        title: product.name,
        description: product.description?.slice(0, 160),
        images: product.image ? [product.image] : [],
      },
    };
  } catch (error) {
    return {
      title: 'Товар не найден | DjangoShop',
    };
  }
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

  if (!product) {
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
        <ProductGallery product={product} />

        {/* Информация о товаре */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          
          <div className="prose max-w-none mb-8 text-gray-600 flex-grow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Описание</h3>
            <p>{product.description}</p>
          </div>

          <div className="border-t border-gray-100 pt-6 mt-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl font-bold text-blue-600">
                {Number(product.price).toLocaleString('ru-RU')} ₽
              </div>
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