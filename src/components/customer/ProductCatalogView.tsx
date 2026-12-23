import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, getCategoryLabel, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { Product } from '../../types';
import { Icon } from '../Icon';
import { ProductCard } from './ProductCard';

interface ProductCatalogViewProps {
  initialCategory: string;
  onBack: () => void;
  onOpenDetail: (product: Product) => void;
  onOpenCart: () => void;
}

export function ProductCatalogView({
  initialCategory,
  onBack,
  onOpenDetail,
  onOpenCart,
}: ProductCatalogViewProps) {
  const { products, lang, cartCount, cartSubtotal } = useStore();
  const dict = I18N[lang];
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'All');
  const [selectedSub, setSelectedSub] = useState('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All');
    setSelectedSub('All');
  }, [initialCategory]);

  const activeCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  const subCategories = activeCategoryObj?.subCategories || [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedSub !== 'All' && p.subCategory !== selectedSub) return false;
      if (inStockOnly && !p.inStock) return false;
      if (q) {
        const hay = `${p.name} ${p.nameRo || ''} ${p.nameUr || ''} ${p.subtitleUr} ${p.keywords} ${p.subCategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedSub, inStockOnly, query]);

  return (
    <div className="flex flex-col pb-24 min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-4 py-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface dark:text-dark-on-surface shrink-0"
              aria-label="Back"
            >
              <Icon name="arrow_back" size={19} />
            </button>
            <div className="min-w-0 text-start">
              <h1 className="font-headline font-bold text-base sm:text-lg text-light-on-surface dark:text-dark-on-surface truncate">
                {activeCategoryObj ? getCategoryLabel(activeCategoryObj, lang) : dict.allGroceries}
              </h1>
              <p className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {dict.itemsCount(filtered.length)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setInStockOnly((v) => !v)}
            className={`px-2.5 py-1.5 rounded-full text-[11px] font-label font-semibold border transition-colors shrink-0 ${
              inStockOnly
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent'
                : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {dict.inStockOnly}
          </button>
        </div>

        <div className="relative">
          <span className="absolute start-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none">
            <Icon name="search" size={18} />
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            className="w-full h-10 ps-9 pe-8 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute end-2 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
            >
              <Icon name="close" size={16} />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedSub('All');
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-label font-semibold whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === 'All'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {dict.filterAll}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedSub('All');
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-label font-semibold whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              <Icon name={cat.icon} size={14} />
              <span>{getCategoryLabel(cat, lang, true)}</span>
            </button>
          ))}
        </div>

        {/* Sub-category strip */}
        {subCategories.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSub(sub)}
                className={`px-2.5 py-1 rounded text-[11px] font-label whitespace-nowrap shrink-0 border transition-colors ${
                  selectedSub === sub
                    ? 'border-light-secondary bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-bold'
                    : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {sub === 'All' ? dict.filterAll : sub}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Grid */}
      <div className="p-4">
        {filtered.length === 0 ? (
          <div className="p-8 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-center text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {dict.noSearchResults}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} />
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart Strip */}
      {cartCount > 0 && (
        <div className="fixed bottom-16 start-0 end-0 px-3 sm:px-4 z-30 pointer-events-none">
          <button
            type="button"
            onClick={onOpenCart}
            className="pointer-events-auto max-w-xl mx-auto w-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-xl px-4 py-3 shadow-lg flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-md bg-light-secondary text-light-on-secondary font-mono font-bold text-xs flex items-center justify-center">
                {cartCount}
              </span>
              <span className="font-mono font-bold text-sm">
                Rs. {cartSubtotal.toLocaleString()}
              </span>
            </div>
            <span className="font-label font-bold text-xs sm:text-sm flex items-center gap-1">
              <span>{dict.viewCart}</span>
              <Icon name="arrow_forward" size={16} />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
