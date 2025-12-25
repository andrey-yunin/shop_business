import Link from 'next/link';
import { Category } from '../../../types';

interface CategorySidebarProps {
  categories: Category[];
  currentCategory?: string;
}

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
          <li key={cat.id}>
            <Link
              href={`/?category=${cat.slug}`}
              className={`block px-3 py-2 rounded-md transition-colors ${
                currentCategory === cat.slug
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}