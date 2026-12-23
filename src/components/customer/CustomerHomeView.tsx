import { useMemo, useState } from 'react';
import { AREAS, CATEGORIES, getCategoryLabel, I18N, IMAGES } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { Product } from '../../types';
import { BrandLogo } from '../BrandLogo';
import { Icon } from '../Icon';
import { ProductCard } from './ProductCard';

interface CustomerHomeViewProps {
  onSelectCategory: (categoryId: string) => void;
  onOpenDetail: (product: Product) => void;
  onOpenCart: () => void;
  onOpenOrders: () => void;
}

export function CustomerHomeView({
  onSelectCategory,
  onOpenDetail,
  onOpenCart,
  onOpenOrders,
}: CustomerHomeViewProps) {
  const {
    products,
    promos,
    appliedPromoCode,
    applyPromo,
    lang,
    settings,
    user,
    updateUser,
    cartCount,
    cartSubtotal,
    showToast,
  } = useStore();
  const dict = I18N[lang];
  const [search, setSearch] = useState('');
  const [areaOpen, setAreaOpen] = useState(false);

  const activeOffers = useMemo(() => promos.filter((p) => p.active), [promos]);

  const categorySections = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      cat,
      items: products.filter((p) => p.category === cat.id),
    })).filter((section) => section.items.length > 0);
  }, [products]);

  const searchMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return null;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.nameRo || '').toLowerCase().includes(q) ||
        (p.nameUr || '').toLowerCase().includes(q) ||
        p.subtitleUr.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, search]);

  const scrollToSection = (categoryId: string) => {
    const el = document.getElementById(`cat-sec-${categoryId.replace(/\W+/g, '-')}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onSelectCategory(categoryId);
    }
  };

  return (
    <div className="flex flex-col pb-28">
      {/* Golden Amber Free Delivery Strip */}
      <div className="bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary text-[11px] font-label font-bold px-3 py-1.5 flex items-center justify-center gap-1.5 text-center">
        <Icon name="local_shipping" size={14} />
        <span>{dict.promoStrip(settings.freeThreshold)}</span>
      </div>

      {/* Emerald Green Store Header (Strictly Customer-Only) */}
      <header className="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-4 pt-3.5 pb-4 rounded-b-2xl shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandLogo customLogo={settings.storeLogo} variant="basket" size="sm" />
            <div className="min-w-0 text-start">
              <h1 className="font-headline font-bold text-base sm:text-lg leading-tight truncate">
                {settings.storeName}
              </h1>
              <button
                type="button"
                onClick={() => setAreaOpen((v) => !v)}
                className="flex items-center gap-1 text-[11px] text-white/90 hover:text-white truncate max-w-[210px] sm:max-w-xs"
              >
                <Icon name="location_on" size={13} filled />
                <span className="truncate">{user.area}</span>
                <Icon name="expand_more" size={14} />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenOrders}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
            aria-label={dict.tabOrders}
          >
            <Icon name="receipt_long" size={18} />
          </button>
        </div>

        {areaOpen && (
          <div className="mt-2 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface rounded-xl shadow-lg border border-light-outline-variant dark:border-dark-outline-variant p-1.5 flex flex-col gap-0.5">
            {AREAS.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => {
                  updateUser({ area });
                  setAreaOpen(false);
                  showToast(`Area set to ${area}`, 'info');
                }}
                className={`w-full text-start px-3 py-2 rounded-lg text-xs font-label flex items-center justify-between ${
                  user.area === area
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary font-bold'
                    : 'hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                }`}
              >
                <span>{area}</span>
                {user.area === area && <Icon name="check" size={15} />}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 text-start">
          <p className="text-xs text-white/90 font-body">
            {dict.greeting},{' '}
            <span className="font-bold text-white">{user.name || 'Customer'}</span>
          </p>
          <div className="mt-2 relative">
            <span className="absolute start-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none">
              <Icon name="search" size={19} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={dict.searchPlaceholder}
              className="w-full h-11 ps-10 pe-9 rounded-xl bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface text-sm font-body placeholder:text-light-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-light-secondary shadow-xs"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
                aria-label="Clear search"
              >
                <Icon name="close" size={18} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Sticky Quick-Scroll Category Pills */}
      {searchMatches === null && (
        <div className="sticky top-0 z-20 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {categorySections.map(({ cat, items }) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToSection(cat.id)}
                className="px-3 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary border border-light-outline-variant dark:border-dark-outline-variant text-xs font-label font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors"
              >
                <Icon name={cat.icon} size={14} />
                <span>{getCategoryLabel(cat, lang, true)}</span>
                <span className="font-mono text-[10px] opacity-75">({items.length})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="px-4 pt-4 flex flex-col gap-6">
        {searchMatches !== null ? (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
                {dict.itemsCount(searchMatches.length)}
              </h2>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-xs font-label font-semibold text-light-primary dark:text-dark-primary"
              >
                {dict.viewAll}
              </button>
            </div>
            {searchMatches.length === 0 ? (
              <div className="p-6 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-center text-sm text-light-on-surface-variant">
                {dict.noSearchResults}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {searchMatches.map((p) => (
                  <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Hero Banner */}
            <section className="relative rounded-2xl overflow-hidden shadow-sm border border-light-outline-variant dark:border-dark-outline-variant min-h-[152px] sm:min-h-[176px] flex items-center">
              <img
                src={IMAGES.ramzanBanner}
                alt={dict.heroTitle}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#072917]/92 via-[#16613A]/78 to-transparent" />
              <div className="relative z-10 p-4 sm:p-6 max-w-sm text-start text-white flex flex-col gap-1.5">
                <span className="inline-flex w-fit items-center gap-1 px-2 py-0.5 rounded bg-light-secondary text-light-on-secondary text-[10px] font-bold uppercase tracking-wider">
                  <Icon name="star" size={12} filled />
                  {dict.heroBadge}
                </span>
                <h2 className="font-headline font-bold text-lg sm:text-2xl leading-tight">
                  {dict.heroTitle}
                </h2>
                <p className="text-xs text-white/90 leading-snug">{dict.heroSub}</p>
                <button
                  type="button"
                  onClick={() => scrollToSection('Rashan')}
                  className="mt-2 w-fit px-4 py-2 rounded-lg bg-light-secondary hover:opacity-95 text-light-on-secondary font-headline font-bold text-xs flex items-center gap-1.5 shadow-sm transition-opacity"
                >
                  <span>{dict.orderPack}</span>
                  <Icon name="arrow_forward" size={15} />
                </button>
              </div>
            </section>

            {/* Active Discounts & Offers Strip */}
            {activeOffers.length > 0 && (
              <section className="flex flex-col gap-2.5 text-start">
                <h2 className="font-headline font-bold text-sm sm:text-base text-light-on-surface dark:text-dark-on-surface flex items-center gap-1.5">
                  <Icon name="local_offer" size={18} className="text-light-secondary" />
                  <span>{dict.activeOffersTitle}</span>
                </h2>
                <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
                  {activeOffers.map((offer) => {
                    const isApplied =
                      appliedPromoCode.toUpperCase() === offer.code.toUpperCase();
                    return (
                      <div
                        key={offer.id}
                        className="min-w-[235px] sm:min-w-[260px] flex-1 p-3 rounded-xl bg-light-secondary-container/75 dark:bg-dark-secondary-container/50 border border-light-secondary/60 flex items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-light-secondary text-light-on-secondary">
                            {offer.code}
                          </span>
                          <p className="text-[11px] font-body text-light-on-secondary-container dark:text-dark-on-secondary-container mt-1.5 leading-snug">
                            {offer.description}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => applyPromo(offer.code)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-label font-bold shrink-0 ${
                            isApplied
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface dark:bg-dark-surface text-light-primary dark:text-dark-primary border border-light-primary/40'
                          }`}
                        >
                          {isApplied ? dict.appliedLabel : dict.applyOffer}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Separate Titled Category Sections with Item Counts */}
            {categorySections.map(({ cat, items }) => (
              <section
                key={cat.id}
                id={`cat-sec-${cat.id.replace(/\W+/g, '-')}`}
                className="scroll-mt-14 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        cat.tone === 'primary'
                          ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary'
                          : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-secondary'
                      }`}
                    >
                      <Icon name={cat.icon} size={18} />
                    </span>
                    <div className="min-w-0 text-start">
                      <h2 className="font-headline font-bold text-sm sm:text-base text-light-on-surface dark:text-dark-on-surface truncate">
                        {getCategoryLabel(cat, lang)}
                      </h2>
                      <p className="text-[11px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {dict.itemsCount(items.length)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-xs font-label font-semibold text-light-primary dark:text-dark-primary flex items-center gap-0.5 hover:underline shrink-0"
                  >
                    <span>{dict.viewAll}</span>
                    <Icon name="chevron_right" size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} compact />
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
      </div>

      {/* Floating Cart Strip */}
      {cartCount > 0 && (
        <div className="fixed bottom-16 start-0 end-0 px-3 sm:px-4 z-30 pointer-events-none">
          <button
            type="button"
            onClick={onOpenCart}
            className="pointer-events-auto max-w-xl mx-auto w-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-xl px-4 py-3 shadow-lg flex items-center justify-between gap-2 border border-light-secondary/40 hover:opacity-95 transition-opacity"
          >
            <div className="flex items-center gap-2.5 text-start">
              <span className="w-7 h-7 rounded-md bg-light-secondary text-light-on-secondary font-mono font-bold text-xs flex items-center justify-center">
                {cartCount}
              </span>
              <div>
                <p className="font-mono font-bold text-sm leading-tight">
                  Rs. {cartSubtotal.toLocaleString()}
                </p>
                <p className="text-[11px] text-white/85 leading-tight">
                  {dict.itemsCount(cartCount)}
                </p>
              </div>
            </div>
            <span className="font-headline font-bold text-xs sm:text-sm flex items-center gap-1">
              <span>{dict.viewCart}</span>
              <Icon name="arrow_forward" size={16} />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
