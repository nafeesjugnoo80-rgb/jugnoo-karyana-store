import { useState } from 'react';
import { I18N } from '../data/seedData';
import { useStore } from '../store/StoreContext';
import type { CustomerScreen, Product } from '../types';
import { Icon } from './Icon';
import { CartCheckoutView } from './customer/CartCheckoutView';
import { CustomerHomeView } from './customer/CustomerHomeView';
import { OnboardingLoginView } from './customer/OnboardingLoginView';
import { OrderTrackingView } from './customer/OrderTrackingView';
import { ProductCatalogView } from './customer/ProductCatalogView';
import { ProductDetailView } from './customer/ProductDetailView';

interface CustomerAppShellProps {
  onOpenAdmin?: () => void;
}

export function CustomerAppShell({ onOpenAdmin }: CustomerAppShellProps) {
  const { cartCount, lang, products, user } = useStore();
  const dict = I18N[lang];
  const [screen, setScreen] = useState<CustomerScreen>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('Rashan');
  const [selectedProductId, setSelectedProductId] = useState<string>('p1');

  // First-Time Setup Only (No OTP / No Repeated Login):
  // Once user saves their Name/Phone/Address, app ALWAYS opens directly to Home!
  if (!user.accountCreated) {
    return (
      <OnboardingLoginView
        mode="setup"
        onSaved={() => setScreen('home')}
        onOpenAdmin={onOpenAdmin}
      />
    );
  }

  const selectedProduct: Product =
    products.find((p) => p.id === selectedProductId) || products[0];

  const handleOpenDetail = (product: Product) => {
    setSelectedProductId(product.id);
    setScreen('detail');
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setScreen('catalog');
  };

  const navItems: Array<{ id: CustomerScreen; label: string; icon: string; badge?: number }> = [
    { id: 'home', label: dict.tabHome, icon: 'home' },
    { id: 'catalog', label: dict.tabCategories, icon: 'grid_view' },
    { id: 'cart', label: dict.tabCart, icon: 'shopping_basket', badge: cartCount },
    { id: 'orders', label: dict.tabOrders, icon: 'receipt_long' },
    { id: 'account', label: dict.tabAccount, icon: 'person' },
  ];

  return (
    <div className="relative flex flex-col w-full flex-1 bg-light-surface-container-low dark:bg-dark-surface-container-low">
      <div className="flex-1">
        {screen === 'home' && (
          <CustomerHomeView
            onSelectCategory={handleSelectCategory}
            onOpenDetail={handleOpenDetail}
            onOpenCart={() => setScreen('cart')}
            onOpenOrders={() => setScreen('orders')}
          />
        )}
        {screen === 'catalog' && (
          <ProductCatalogView
            initialCategory={selectedCategory}
            onBack={() => setScreen('home')}
            onOpenDetail={handleOpenDetail}
            onOpenCart={() => setScreen('cart')}
          />
        )}
        {screen === 'detail' && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => setScreen('home')}
            onOpenCart={() => setScreen('cart')}
          />
        )}
        {screen === 'cart' && (
          <CartCheckoutView
            onBack={() => setScreen('home')}
            onOrderPlaced={() => setScreen('orders')}
          />
        )}
        {screen === 'orders' && (
          <OrderTrackingView
            onBack={() => setScreen('home')}
            onOpenCart={() => setScreen('cart')}
          />
        )}
        {screen === 'account' && (
          <OnboardingLoginView
            mode="account"
            onSaved={() => setScreen('home')}
            onOpenAdmin={onOpenAdmin}
          />
        )}
      </div>

      {/* Customer Bottom Navigation (Strictly NO Admin Controls) */}
      <nav
        aria-label="Customer Navigation"
        className="sticky bottom-0 z-40 h-16 bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-around px-1"
      >
        {navItems.map((item) => {
          const active =
            screen === item.id || (screen === 'detail' && item.id === 'catalog');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'catalog') setSelectedCategory('All');
                setScreen(item.id);
              }}
              className={`relative flex flex-col items-center justify-center flex-1 h-full gap-0.5 text-[10px] sm:text-[11px] font-label transition-colors ${
                active
                  ? 'text-light-primary dark:text-dark-primary font-bold'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {active && (
                <span className="absolute top-0 w-10 h-0.5 rounded-full bg-light-primary dark:bg-dark-primary" />
              )}
              <div className="relative">
                <Icon name={item.icon} size={21} filled={active} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -end-2.5 min-w-[16px] h-4 px-1 rounded-full bg-light-secondary text-light-on-secondary font-mono font-bold text-[10px] flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="truncate max-w-[72px]">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
