import React from 'react';
import { AssetCategory } from '../types';

interface CategoryTabsProps {
  categories: AssetCategory[];
  activeCategory: AssetCategory;
  onSelectCategory: (category: AssetCategory) => void;
  counts?: Record<AssetCategory, number>;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 scrollbar-thin">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        const count = counts ? counts[cat] : undefined;

        return (
          <button
            key={cat}
            id={`tab-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              isActive
                ? 'bg-[#0B132B] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <span>{cat}</span>
            {count !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
