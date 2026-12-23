import { useMemo, useState } from 'react';
import { getProductLabel, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { AdminScreen } from '../../types';
import { BrandLogo } from '../BrandLogo';
import { Icon } from '../Icon';
import { AdminInventoryView } from './AdminInventoryView';
import { AdminOrderCard } from './AdminOrderCard';
import { AdminSalesView } from './AdminSalesView';

interface AdminDashboardShellProps {
  onOpenCustomerStore: () => void;
}

export function AdminDashboardShell({ onOpenCustomerStore }: AdminDashboardShellProps) {
  const {
    orders,
    products,
    settings,
    lang,
    newOrderAlert,
    dismissOrderAlert,
    triggerVoiceAlert,
    updateOrderStatus,
    updateProductPrice,
    updateSettings,
    logoutAdmin,
    showToast,
  } = useStore();
  const dict = I18N[lang];

  const [activeTab, setActiveTab] = useState<AdminScreen>('orders');
  const [filter, setFilter] = useState<'all' | 'new' | 'out' | 'done'>('all');

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (filter === 'new')
        return o.status === 'Order Placed' || o.status === 'Accepted' || o.status === 'Packed';
      if (filter === 'out') return o.status === 'Out for Delivery';
      if (filter === 'done') return o.status === 'Delivered';
      return true;
    });
  }, [orders, filter]);

  const metrics = useMemo(() => {
    const newCount = orders.filter((o) => o.status === 'Order Placed').length;
    const todayOrders = orders.filter((o) => o.dateLabel === 'Today' && o.status !== 'Cancelled');
    const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
    const pendingCod = orders
      .filter((o) => o.paymentMethod === 'COD' && o.status !== 'Delivered' && o.status !== 'Cancelled')
      .reduce((s, o) => s + o.total, 0);
    return { newCount, todayCount: todayOrders.length, todayRevenue, pendingCod };
  }, [orders]);

  const dailyRateItems = useMemo(() => {
    const ids = ['p1', 'p4', 'p5'];
    return ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  }, [products]);

  const navItems: Array<{ id: AdminScreen; label: string; icon: string; badge?: number }> = [
    { id: 'orders', label: dict.navLiveOrders, icon: 'notifications_active', badge: metrics.newCount },
    { id: 'inventory', label: dict.navInventory, icon: 'inventory_2' },
    { id: 'sales', label: dict.navSales, icon: 'trending_up' },
    { id: 'settings', label: dict.navSettings, icon: 'settings' },
  ];

  const handleTestVoice = () => {
    triggerVoiceAlert('#JK-TEST');
    showToast('Voice & chime alert tested!', 'info');
  };

  return (
    <div className="flex flex-col lg:flex-row w-full flex-1 bg-light-surface-container-low dark:bg-dark-surface-container-low">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-light-surface dark:bg-dark-surface border-e border-light-outline-variant dark:border-dark-outline-variant p-4 justify-between gap-4">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2.5 text-start">
            <BrandLogo customLogo={settings.storeLogo} variant="basket" size="md" />
            <div className="min-w-0">
              <p className="font-headline font-bold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                {settings.storeName}
              </p>
              <span className="inline-block px-1.5 py-0.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary text-[10px] font-bold uppercase tracking-wider">
                {dict.ownerPanelTag}
              </span>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-label transition-colors ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-semibold'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name={item.icon} size={19} filled={active} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        active
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-secondary-container text-light-on-secondary-container'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
            <button
              type="button"
              onClick={handleTestVoice}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-light-secondary-container/70 dark:bg-dark-secondary-container/50 text-light-on-secondary-container dark:text-dark-on-secondary-container text-xs font-label font-bold hover:opacity-90"
            >
              <Icon name="campaign" size={16} />
              <span>{dict.testVoiceAlert}</span>
            </button>
            <button
              type="button"
              onClick={onOpenCustomerStore}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface hover:border-light-primary"
            >
              <Icon name="storefront" size={16} />
              <span>{dict.openCustomerStore}</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-error/40 text-xs font-label font-semibold text-error hover:bg-error/10"
            >
              <Icon name="logout" size={16} />
              <span>{dict.lockAdmin}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-start">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.storeStatus}
            </span>
            <button
              type="button"
              onClick={() => updateSettings({ acceptingOrders: !settings.acceptingOrders })}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                settings.acceptingOrders
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-error text-on-error'
              }`}
            >
              {settings.acceptingOrders ? dict.acceptingOrders : dict.paused}
            </button>
          </div>
          <button
            type="button"
            onClick={() => updateSettings({ soundAlert: !settings.soundAlert })}
            className="flex items-center gap-2 text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface"
          >
            <Icon name={settings.soundAlert ? 'volume_up' : 'volume_off'} size={16} />
            <span>{settings.soundAlert ? dict.soundAlertOn : dict.soundAlertOff}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile/Tablet Tab Bar */}
        <div className="lg:hidden sticky top-14 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-2 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-label whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-semibold'
                    : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant'
                }`}
              >
                <Icon name={item.icon} size={15} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-1.5 rounded-full bg-light-secondary text-light-on-secondary text-[10px] font-mono font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-5 flex flex-col gap-5 max-w-6xl w-full mx-auto">
          {/* Loud New Order Real-Time Banner */}
          {newOrderAlert && (
            <div className="alert-pulse rounded-xl bg-light-secondary-container dark:bg-dark-secondary-container border-2 border-light-secondary p-3.5 flex items-center justify-between gap-3 flex-wrap text-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                  <Icon name="notifications_active" size={22} filled />
                </div>
                <div>
                  <p className="font-headline font-bold text-sm text-light-on-secondary-container dark:text-dark-on-secondary-container">
                    {dict.newOrderBanner}
                  </p>
                  <p className="text-xs font-mono text-light-on-secondary-container/90 dark:text-dark-on-secondary-container/90">
                    {newOrderAlert.id} • {newOrderAlert.customerName} • Rs.{' '}
                    {newOrderAlert.total.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('orders');
                    setFilter('new');
                    dismissOrderAlert();
                  }}
                  className="px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary text-xs font-label font-semibold"
                >
                  {dict.navLiveOrders}
                </button>
                <button
                  type="button"
                  onClick={dismissOrderAlert}
                  className="px-2.5 py-1.5 rounded-md border border-light-secondary text-xs font-label font-semibold text-light-on-secondary-container"
                >
                  {dict.dismissBtn}
                </button>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="flex items-center justify-between gap-3 flex-wrap text-start">
            <div>
              <h1 className="font-headline font-bold text-xl sm:text-2xl text-light-on-surface dark:text-dark-on-surface">
                {dict.storeOwnerDashboard}
              </h1>
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {dict.adminSubtitle}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleTestVoice}
                className="lg:hidden px-3 py-2 rounded-lg border border-light-secondary bg-light-secondary-container/60 text-light-on-secondary-container text-xs font-label font-bold flex items-center gap-1"
              >
                <Icon name="campaign" size={16} />
                <span>{dict.testVoiceAlert}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inventory')}
                className="px-3 py-2 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-headline font-bold flex items-center gap-1.5"
              >
                <Icon name="add_circle" size={16} />
                <span>{dict.addProduct}</span>
              </button>
            </div>
          </div>

          {activeTab === 'orders' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-start">
                <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-xs flex items-center justify-between">
                  <div>
                    <p className="text-xs font-label text-light-on-surface-variant">
                      {dict.navLiveOrders}
                    </p>
                    <p className="font-mono font-bold text-2xl text-light-on-surface dark:text-dark-on-surface mt-0.5">
                      {metrics.todayCount}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center">
                    <Icon name="shopping_bag" size={22} />
                  </div>
                </div>
                <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-xs flex items-center justify-between">
                  <div>
                    <p className="text-xs font-label text-light-on-surface-variant">
                      {dict.todaySales}
                    </p>
                    <p className="font-mono font-bold text-2xl text-light-primary dark:text-dark-primary mt-0.5">
                      Rs. {metrics.todayRevenue.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-secondary flex items-center justify-center">
                    <Icon name="payments" size={22} />
                  </div>
                </div>
                <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-xs flex items-center justify-between">
                  <div>
                    <p className="text-xs font-label text-light-on-surface-variant">
                      {dict.pendingCod}
                    </p>
                    <p className="font-mono font-bold text-2xl text-light-on-surface dark:text-dark-on-surface mt-0.5">
                      Rs. {metrics.pendingCod.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center">
                    <Icon name="wallet" size={22} />
                  </div>
                </div>
              </div>

              <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3 shadow-xs text-start">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface">
                    {dict.dailyRatesHeading}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inventory')}
                    className="text-xs font-label font-semibold text-light-primary dark:text-dark-primary hover:underline"
                  >
                    {dict.navInventory}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {dailyRateItems.map((prod) => {
                    if (!prod) return null;
                    return (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
                      >
                        <div className="min-w-0">
                          <p className="font-title font-semibold text-xs text-light-on-surface dark:text-dark-on-surface truncate">
                            {getProductLabel(prod, lang)}
                          </p>
                          <p className="font-mono text-[11px] text-light-on-surface-variant">
                            {prod.unit}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              updateProductPrice(prod.id, Math.max(10, prod.basePrice - 10))
                            }
                            className="w-7 h-7 rounded bg-light-surface dark:bg-dark-surface border border-light-outline-variant font-mono text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="font-mono font-bold text-xs min-w-[54px] text-center text-light-primary dark:text-dark-primary">
                            Rs.{prod.basePrice}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateProductPrice(prod.id, prod.basePrice + 10)}
                            className="w-7 h-7 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-xs font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
                    {dict.incomingOrders} ({filteredOrders.length})
                  </h2>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[
                      { id: 'all', label: dict.filterAll },
                      { id: 'new', label: dict.filterNew },
                      { id: 'out', label: dict.filterDispatched },
                      { id: 'done', label: dict.filterDelivered },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFilter(f.id as typeof filter)}
                        className={`px-3 py-1 rounded-full text-xs font-label font-semibold ${
                          filter === f.id
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                            : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant text-light-on-surface-variant'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
                  {filteredOrders.map((ord) => (
                    <AdminOrderCard key={ord.id} order={ord} onUpdateStatus={updateOrderStatus} />
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'inventory' && <AdminInventoryView mode="inventory" />}
          {activeTab === 'sales' && <AdminSalesView />}
          {activeTab === 'settings' && <AdminInventoryView mode="settings" />}
        </div>
      </div>
    </div>
  );
}
