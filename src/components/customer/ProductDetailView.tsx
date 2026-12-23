import { useState } from 'react';
import { getCategoryIcon, getProductLabel, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { Product } from '../../types';
import { Icon } from '../Icon';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onOpenCart: () => void;
}

export function ProductDetailView({ product, onBack, onOpenCart }: ProductDetailViewProps) {
  const { cart, updateCart, lang, user, showToast } = useStore();
  const dict = I18N[lang];
  const defaultVariant =
    product.variants.find((v) => v.label === product.unit) ||
    product.variants[0] || {
      label: product.unit,
      price: product.basePrice,
    };

  const [selectedLabel, setSelectedLabel] = useState(defaultVariant.label);
  const selectedVariant =
    product.variants.find((v) => v.label === selectedLabel) || defaultVariant;

  const cartItem = cart.find(
    (c) => c.productId === product.id && c.weight === selectedVariant.label
  );
  const currentQty = cartItem ? cartItem.qty : 0;
  const displayName = getProductLabel(product, lang);
  const fallbackIcon = getCategoryIcon(product.category);

  const handleAdd = () => {
    if (!product.inStock) return;
    updateCart(product.id, selectedVariant.label, 1);
    showToast(`${displayName} (${selectedVariant.label}) added to cart`);
  };

  return (
    <div className="flex flex-col min-h-full pb-28 bg-light-surface dark:bg-dark-surface">
      <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
        <button
          type="button"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
          aria-label="Back"
        >
          <Icon name="arrow_back" size={20} />
        </button>
        <span className="font-title font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate px-2">
          {displayName}
        </span>
        <button
          type="button"
          onClick={onOpenCart}
          className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-primary dark:text-dark-primary"
          aria-label={dict.tabCart}
        >
          <Icon name="shopping_basket" size={19} />
        </button>
      </div>

      <div className="max-w-3xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-4">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center">
          {product.image ? (
            <img
              src={product.image}
              alt={displayName}
              className={`w-full h-full object-cover ${!product.inStock ? 'grayscale opacity-60' : ''}`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 w-full h-full bg-gradient-to-br from-light-primary-container to-light-secondary-container/60 dark:from-dark-primary-container dark:to-dark-secondary-container/40 text-light-primary dark:text-dark-primary">
              <div className="w-24 h-24 rounded-3xl bg-light-surface/90 dark:bg-dark-surface/80 border border-light-primary/20 shadow-sm flex items-center justify-center">
                <Icon name={fallbackIcon} size={52} />
              </div>
              <span className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {product.category}
              </span>
            </div>
          )}
          {product.discount > 0 && product.inStock && (
            <span className="absolute top-3 start-3 px-2 py-1 rounded-md bg-light-secondary text-light-on-secondary font-mono font-bold text-xs shadow-sm">
              -{product.discount}% OFF
            </span>
          )}
        </div>

        <div className="flex flex-col gap-4 text-start">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold ${
                  product.inStock
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary'
                    : 'bg-error/15 text-error'
                }`}
              >
                <Icon name={product.inStock ? 'check_circle' : 'cancel'} size={13} filled />
                {product.inStock ? dict.inStock : dict.outOfStock}
              </span>
              <span className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {product.subCategory}
              </span>
            </div>

            <h1 className="font-headline font-bold text-2xl text-light-on-surface dark:text-dark-on-surface leading-tight">
              {displayName}
            </h1>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              {product.subtitleUr}
            </p>
          </div>

          <div className="flex items-baseline gap-2.5 flex-wrap">
            <span className="font-mono font-bold text-2xl text-light-primary dark:text-dark-primary">
              Rs. {selectedVariant.price.toLocaleString()}
            </span>
            {selectedVariant.mrp && selectedVariant.mrp > selectedVariant.price && (
              <span className="font-mono text-sm text-light-on-surface-variant line-through">
                Rs. {selectedVariant.mrp.toLocaleString()}
              </span>
            )}
          </div>

          {product.description && (
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {product.description}
            </p>
          )}

          <div className="flex flex-col gap-2">
            <span className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.selectWeight}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {product.variants.map((v) => {
                const active = v.label === selectedVariant.label;
                return (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setSelectedLabel(v.label)}
                    className={`p-2.5 rounded-lg border text-start transition-colors ${
                      active
                        ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/60 dark:bg-dark-primary-container/60'
                        : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary/60'
                    }`}
                  >
                    <p className="font-mono font-bold text-xs text-light-on-surface dark:text-dark-on-surface">
                      {v.label}
                    </p>
                    <p className="font-mono text-[11px] text-light-primary dark:text-dark-primary font-semibold">
                      Rs. {v.price.toLocaleString()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 flex flex-col gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <div className="flex items-center gap-2">
              <Icon name="local_shipping" size={16} className="text-light-primary dark:text-dark-primary" />
              <span>{dict.expressDeliveryInfo(user.area)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="repeat" size={16} className="text-light-secondary" />
              <span>{dict.mahanaEligible}</span>
            </div>
          </div>

          <div className="pt-1 flex items-center gap-2.5">
            {!product.inStock ? (
              <button
                type="button"
                disabled
                className="flex-1 h-12 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant font-label font-bold text-sm cursor-not-allowed"
              >
                {dict.outOfStock}
              </button>
            ) : currentQty > 0 ? (
              <>
                <div className="flex items-center justify-between gap-3 bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-xl px-2 h-12 min-w-[136px]">
                  <button
                    type="button"
                    onClick={() => updateCart(product.id, selectedVariant.label, -1)}
                    className="w-8 h-8 rounded-lg bg-black/15 flex items-center justify-center"
                  >
                    <Icon name="remove" size={18} />
                  </button>
                  <span className="font-mono font-bold text-base">{currentQty}</span>
                  <button
                    type="button"
                    onClick={() => updateCart(product.id, selectedVariant.label, 1)}
                    className="w-8 h-8 rounded-lg bg-black/15 flex items-center justify-center"
                  >
                    <Icon name="add" size={18} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="flex-1 h-12 rounded-xl bg-light-secondary text-light-on-secondary font-headline font-bold text-sm flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>{dict.viewCart}</span>
                  <Icon name="arrow_forward" size={17} />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 rounded-xl bg-light-secondary hover:opacity-95 text-light-on-secondary font-headline font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <Icon name="add_shopping_cart" size={18} />
                <span>
                  {dict.addBtn} • Rs. {selectedVariant.price.toLocaleString()}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
