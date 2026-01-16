'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Category } from '../../types';

interface CategorySidebarProps {
  categories: Category[];
  currentCategory?: string;
}

// Проверяем, активна ли категория или одна из её подкатегорий (рекурсивно)
const isCategoryActive = (category: Category, currentSlug?: string): boolean => {
  if (!currentSlug) return false;
  if (category.slug === currentSlug) return true;
  if (category.children) {
    return category.children.some((child) => isCategoryActive(child, currentSlug));
  }
  return false;
};

const CategoryItem = ({ category, currentCategory, depth = 0 }: { category: Category, currentCategory?: string, depth?: number }) => {
  const isActive = currentCategory === category.slug;
  const hasChildren = category.children && category.children.length > 0;
  const [isExpanded, setIsExpanded] = useState(false);

  // Автоматически раскрываем категорию, если она или её дети активны
  useEffect(() => {
    if (isCategoryActive(category, currentCategory)) {
      setIsExpanded(true);
    }
  }, [currentCategory, category]);

  const toggleExpand = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <li>
      <div
        className={`flex items-center justify-between px-3 py-2 rounded-md transition-colors ${
          isActive
            ? 'bg-blue-50 text-blue-700 font-medium'
            : 'text-gray-600 hover:bg-gray-50'
        }`}
        style={{ marginLeft: `${depth * 12}px` }}
      >
        <Link href={`/?category=${category.slug}`} className="flex-grow">
          {category.name}
        </Link>
        {hasChildren && (
          <button onClick={toggleExpand} className="p-1 focus:outline-none hover:bg-black/5 rounded">
            <svg className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        )}
      </div>
      {hasChildren && isExpanded && (
        <ul className="mt-1 space-y-1">
          {category.children!.map((child) => (
            <CategoryItem
              key={child.id}
              category={child}
              currentCategory={currentCategory}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export function CategorySidebar({ categories, currentCategory }: CategorySidebarProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
      <h3 className="font-bold text-lg mb-4">Категории</h3>
      <ul className="space-y-2">
        <li>
          <Link
            href="/"
            className={`block px-3 py-2 rounded-md transition-colors ${
              !currentCategory
                ? 'bg-blue-50 text-blue-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Все товары
          </Link>
        </li>
        {categories.map((cat) => (
          <CategoryItem key={cat.id} category={cat} currentCategory={currentCategory} />
        ))}
      </ul>
    </div>
  );
}