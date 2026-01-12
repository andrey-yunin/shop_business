import { MetadataRoute } from 'next';

type Product = {
  id: number;
  updated_at: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
  const apiUrl = rawApiUrl.replace(/\/api\/?$/, '');

  // 1. Статические маршруты
  const routes = [
    '',
    '/delivery',
    '/privacy',
    '/offer',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 1,
  }));

  // 2. Динамические маршруты (Товары)
  let products: Product[] = [];
  try {
    // Запрашиваем товары (увеличиваем лимит, чтобы получить максимум для sitemap)
    const res = await fetch(`${apiUrl}/api/products/?limit=1000`, {
      next: { revalidate: 3600 }, // Кэшируем на 1 час
    });
    
    if (res.ok) {
      const data = await res.json();
      // Поддержка пагинации DRF (если ответ в поле results) или просто массив
      products = Array.isArray(data) ? data : data.results || [];
    }
  } catch (error) {
    console.error('Sitemap generation error:', error);
  }

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/product/${product.id}`,
    lastModified: new Date(product.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...routes, ...productRoutes];
}