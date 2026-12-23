import { useState } from 'react';
import { getCategoryIcon, getProductLabel, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { Product } from '../../types';
import { Icon } from '../Icon';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  compact?: boolean;
}

export function ProductCard({ product, onOpenDetail, compact = false }: ProductCardProps) {
  const { cart, updateCart, lang } = useStore();
  const dict = I18N[lang];
  const defaultVariant =
    product.variants.find((v) => v.label === product.unit) ||
    product.variants[0] || {
      label: product.unit,
      price: product.basePrice,
    };

  const [selectedLabel, setSelectedLabel] = useState(defaultVariant.label);
  const activeVariant =
    product.variants.find((v) => v.label === selectedLabel) || defaultVariant;

  const cartItem = cart.find(
    (c) => c.productId === product.id && c.weight === activeVariant.label
  );
  const qty = cartItem ? cartItem.qty : 0;
  const displayName = getProductLabel(product, lang);
  const fallbackIcon = getCategoryIcon(product.category);

  return (
    <article
      className={`group flex flex-col bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl shadow-xs overflow-hidden transition-all ${
        !product.inStock
          ? 'opacity-80'
          : 'hover:border-light-primary/60 dark:hover:border-dark-primary/60'
      }`}
    >
      <button
        type="button"
        onClick={() => onOpenDetail(product)}
        className={`relative w-full ${
          compact ? 'aspect-[4/3]' : 'aspect-square'
        } bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden text-start flex items-center justify-center`}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={displayName}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              !product.inStock ? 'grayscale opacity-55' : ''
            }`}
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1.5 w-full h-full bg-gradient-to-br from-light-primary-container/70 to-light-secondary-container/50 dark:from-dark-primary-container/60 dark:to-dark-secondary-container/40 text-light-primary dark:text-dark-primary">
            <div className="w-14 h-14 rounded-2xl bg-light-surface/90 dark:bg-dark-surface/80 border border-light-primary/20 shadow-xs flex items-center justify-center">
              <Icon name={fallbackIcon} size={30} />
            </div>
            <span className="text-[10px] font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant px-2 truncate max-w-full">
              {product.category}
            </span>
          </div>
        )}

        {product.discount > 0 && product.inStock && (
          <span className="absolute top-2 start-2 px-1.5 py-0.5 rounded bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary text-[10px] font-bold font-mono tracking-wide shadow-xs">
            -{product.discount}%
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-2">
            <span className="px-2 py-1 rounded bg-error text-on-error text-[10px] font-bold uppercase tracking-wider text-center">
              {dict.outOfStock}
            </span>
          </div>
        )}
      </button>

      <div className="flex-1 flex flex-col p-2.5 sm:p-3 gap-1.5">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-start focus:outline-none"
        >
          <h4 className="font-title font-semibold text-sm text-light-on-surface dark:text-dark-on-surface leading-snug line-clamp-2 min-h-[2.3rem]">
            {displayName}
          </h4>
        </button>

        {/* Inline Weight / Size Selector */}
        {product.variants.length > 1 ? (
          <select
            aria-label={`Select weight for ${displayName}`}
            value={activeVariant.label}
            onChange={(e) => setSelectedLabel(e.target.value)}
            className="h-7 px-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-[11px] font-semibold text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
          >
            {product.variants.map((v) => (
              <option key={v.label} value={v.label}>
                {v.label} — Rs. {v.price.toLocaleString()}
              </option>
            ))}
          </select>
        ) : (
          <span className="inline-block text-[11px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {activeVariant.label}
          </span>
        )}

        <div className="mt-auto pt-1 flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-1 flex-wrap">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-mono font-bold text-sm sm:text-base text-light-primary dark:text-dark-primary">
                Rs. {activeVariant.price.toLocaleString()}
              </span>
              {activeVariant.mrp && activeVariant.mrp > activeVariant.price && (
                <span className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant line-through">
                  Rs. {activeVariant.mrp.toLocaleString()}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] font-label font-semibold ${
                product.inStock ? 'text-light-primary dark:text-dark-primary' : 'text-error'
              }`}
            >
              {product.inStock ? dict.inStock : dict.outOfStock}
            </span>
          </div>

          {!product.inStock ? (
            <button
              type="button"
              disabled
              className="w-full py-2 px-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant text-xs font-label font-semibold cursor-not-allowed"
            >
              {dict.outOfStock}
            </button>
          ) : qty > 0 ? (
            <div className="w-full flex items-center justify-between bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-lg px-1 py-1">
              <button
                type="button"
                onClick={() => updateCart(product.id, activeVariant.label, -1)}
                className="w-7 h-7 flex items-center justify-center rounded bg-black/15 hover:bg-black/25 transition-colors"
                aria-label={`Decrease quantity of ${displayName}`}
              >
                <Icon name="remove" size={16} />
              </button>
              <span className="font-mono font-bold text-sm">{qty}</span>
              <button
                type="button"
                onClick={() => updateCart(product.id, activeVariant.label, 1)}
                className="w-7 h-7 flex items-center justify-center rounded bg-black/15 hover:bg-black/25 transition-colors"
                aria-label={`Increase quantity of ${displayName}`}
              >
                <Icon name="add" size={16} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => updateCart(product.id, activeVariant.label, 1)}
              className="w-full py-2 px-2 rounded-lg bg-light-secondary hover:opacity-95 active:scale-[0.99] text-light-on-secondary text-xs font-headline font-bold transition-all flex items-center justify-center gap-1 shadow-xs"
            >
              <Icon name="add_shopping_cart" size={15} />
              <span>{dict.addToCart}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
