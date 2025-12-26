'use client';
import { useState, useEffect } from 'react';
import { Product } from '../../../types';

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [mainImage, setMainImage] = useState(product.image);

  // Обновляем главное фото, если изменился товар (при навигации)
  useEffect(() => {
    setMainImage(product.image);
  }, [product]);

  // Собираем все картинки: главную + дополнительные
  const allImages = [
    ...(product.image ? [{ id: -1, image: product.image }] : []),
    ...product.images
  ];

  if (allImages.length === 0) {
     return (
        <div className="bg-gray-50 rounded-lg aspect-square flex items-center justify-center text-gray-300">
          <span className="text-8xl">📦</span>
        </div>
     );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Главное фото */}
      <div className="bg-gray-50 rounded-lg aspect-square flex items-center justify-center overflow-hidden relative border border-gray-100">
          <img
            src={mainImage?.startsWith('http') ? mainImage : `http://localhost:8000${mainImage}`}
            alt={product.name}
            className="w-full h-full object-contain"
          />
      </div>
      
      {/* Миниатюры */}
      {allImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {allImages.map((img) => (
            <button
              key={img.id}
              onClick={() => setMainImage(img.image)}
              className={`w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 ${mainImage === img.image ? 'border-blue-600' : 'border-transparent'}`}
            >
              <img
                src={img.image.startsWith('http') ? img.image : `http://localhost:8000${img.image}`}
                alt={`Фото ${img.id}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}