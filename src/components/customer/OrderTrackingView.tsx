import { getPaymentLabel, getStatusLabel, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { OrderStatus } from '../../types';
import { Icon } from '../Icon';

interface OrderTrackingViewProps {
  onBack: () => void;
  onOpenCart: () => void;
}

const TIMELINE_STEPS: OrderStatus[] = [
  'Order Placed',
  'Accepted',
  'Packed',
  'Out for Delivery',
  'Delivered',
];

export function OrderTrackingView({ onBack, onOpenCart }: OrderTrackingViewProps) {
  const { myOrders, settings, lang, reorderFromHistory } = useStore();
  const dict = I18N[lang];

  const ownerDigits = (settings.ownerPhone || '03001234567').replace(/\D/g, '');
  const ownerWa = ownerDigits.startsWith('0') ? `92${ownerDigits.slice(1)}` : ownerDigits;

  const activeOrder =
    myOrders.find((o) => o.status !== 'Delivered' && o.status !== 'Cancelled') || myOrders[0];
  const pastOrders = myOrders.filter((o) => o.id !== activeOrder?.id);

  const currentStepIdx = activeOrder ? TIMELINE_STEPS.indexOf(activeOrder.status) : -1;

  const handleReorder = (orderId: string) => {
    const added = reorderFromHistory(orderId);
    if (added > 0) {
      onOpenCart();
    }
  };

  return (
    <div className="flex flex-col pb-24 min-h-full bg-light-surface-container-low dark:bg-dark-surface-container-low">
      <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface dark:text-dark-on-surface shrink-0"
            aria-label="Back"
          >
            <Icon name="arrow_back" size={19} />
          </button>
          <div className="text-start min-w-0">
            <h1 className="font-headline font-bold text-base sm:text-lg text-light-on-surface dark:text-dark-on-surface leading-tight truncate">
              {dict.orderTracking}
            </h1>
            <p className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {dict.liveStatusSub}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary text-[10px] font-label font-semibold shrink-0">
          <Icon name="verified_user" size={13} />
          {dict.privacyNote}
        </span>
      </header>

      <div className="max-w-3xl mx-auto w-full p-4 flex flex-col gap-4">
        {!activeOrder ? (
          <div className="p-8 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-center flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center">
              <Icon name="receipt_long" size={30} />
            </div>
            <p className="font-title font-bold text-base text-light-on-surface dark:text-dark-on-surface">
              {dict.noOrdersYet}
            </p>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs">
              {dict.noOrdersHint}
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-1 px-5 py-2.5 rounded-xl bg-light-secondary text-light-on-secondary font-headline font-bold text-xs"
            >
              {dict.allGroceries}
            </button>
          </div>
        ) : (
          <section className="bg-light-surface dark:bg-dark-surface rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-xs text-start">
            <div className="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-4 flex items-center justify-between gap-2 flex-wrap">
              <div>
                <p className="font-mono font-bold text-sm">
                  {settings.storeName} • {activeOrder.id}
                </p>
                <p className="text-xs text-white/85">
                  {activeOrder.dateLabel} • {activeOrder.createdAt}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary text-xs font-label font-bold">
                {getStatusLabel(activeOrder.status, lang)}
              </span>
            </div>

            <div className="p-4 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-light-primary-container/50 dark:bg-dark-primary-container/40 border border-light-primary/20">
                <div>
                  <p className="text-[11px] font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {dict.estimatedArrival}
                  </p>
                  <p className="font-headline font-bold text-lg text-light-primary dark:text-dark-primary">
                    {activeOrder.eta || getStatusLabel(activeOrder.status, lang)}
                  </p>
                </div>
                <Icon
                  name={activeOrder.status === 'Delivered' ? 'verified' : 'two_wheeler'}
                  size={30}
                  className="text-light-primary dark:text-dark-primary"
                />
              </div>

              {/* Timeline */}
              <div className="flex flex-col gap-3">
                <h2 className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface">
                  {dict.orderProgress}
                </h2>
                {TIMELINE_STEPS.map((step, idx) => {
                  const done = currentStepIdx >= idx && activeOrder.status !== 'Cancelled';
                  const current = currentStepIdx === idx;
                  const subtitle =
                    step === 'Out for Delivery'
                      ? dict.riderOnWay
                      : step === 'Packed'
                      ? dict.sealedAwaiting
                      : step === 'Accepted'
                      ? dict.acceptedAtStore
                      : step === 'Order Placed'
                      ? dict.receivedAtStore
                      : activeOrder.dateLabel;
                  return (
                    <div key={step} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                            done
                              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                              : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant'
                          }`}
                        >
                          <Icon name={done ? 'check' : 'schedule'} size={14} />
                        </span>
                        {idx < TIMELINE_STEPS.length - 1 && (
                          <span
                            className={`w-0.5 h-6 mt-0.5 ${
                              currentStepIdx > idx
                                ? 'bg-light-primary dark:bg-dark-primary'
                                : 'bg-light-outline-variant dark:bg-dark-outline-variant'
                            }`}
                          />
                        )}
                      </div>
                      <div className="pt-0.5">
                        <p
                          className={`text-xs font-label ${
                            current
                              ? 'font-bold text-light-primary dark:text-dark-primary'
                              : 'font-semibold text-light-on-surface dark:text-dark-on-surface'
                          }`}
                        >
                          {getStatusLabel(step, lang)}
                        </p>
                        <p className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Receipt Summary */}
              <div className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-xs flex flex-col gap-1.5">
                <p className="font-title font-bold text-light-on-surface dark:text-dark-on-surface">
                  {dict.itemizedBill}
                </p>
                {activeOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between gap-2 text-light-on-surface-variant">
                    <span>
                      {item.qty}x {item.name} ({item.weight})
                    </span>
                    <span className="font-mono">Rs. {(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <span className="text-light-on-surface-variant">
                    {getPaymentLabel(activeOrder.paymentMethod, lang)}
                  </span>
                  <span className="font-mono font-bold text-sm text-light-primary dark:text-dark-primary">
                    Rs. {activeOrder.total.toLocaleString()}
                  </span>
                </div>
                <p className="pt-1 text-[11px] text-light-on-surface-variant">
                  <span className="font-semibold">{dict.deliveringTo}: </span>
                  {activeOrder.address}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${ownerDigits}`}
                  className="h-10 rounded-lg border border-light-primary text-light-primary dark:text-dark-primary text-xs font-label font-semibold flex items-center justify-center gap-1.5 hover:bg-light-primary-container/40"
                >
                  <Icon name="call" size={16} />
                  <span>{dict.callRider}</span>
                </a>
                <a
                  href={`https://wa.me/${ownerWa}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-label font-semibold flex items-center justify-center gap-1.5 hover:opacity-95"
                >
                  <Icon name="chat" size={16} />
                  <span>{dict.whatsappStore}</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {pastOrders.length > 0 && (
          <section className="flex flex-col gap-2.5 text-start">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
                {dict.historyHeading}
              </h2>
              <span className="text-[11px] font-label font-semibold text-light-secondary">
                {dict.oneTapReorder}
              </span>
            </div>
            {pastOrders.map((ord) => (
              <div
                key={ord.id}
                className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-3.5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono font-bold text-xs text-light-on-surface dark:text-dark-on-surface">
                      {ord.id}
                    </p>
                    <p className="text-[11px] text-light-on-surface-variant">
                      {ord.dateLabel} • {dict.itemsCount(ord.items.length)}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary text-[10px] font-bold">
                    {getStatusLabel(ord.status, lang)}
                  </span>
                </div>
                <p className="text-xs text-light-on-surface-variant truncate">
                  {ord.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
                </p>
                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <span className="font-mono font-bold text-sm text-light-primary dark:text-dark-primary">
                    Rs. {ord.total.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleReorder(ord.id)}
                    className="px-3 py-1.5 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-label font-bold flex items-center gap-1"
                  >
                    <Icon name="repeat" size={14} />
                    <span>{dict.reorder}</span>
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
