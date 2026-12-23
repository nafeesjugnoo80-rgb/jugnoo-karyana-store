import { useState } from 'react';
import { getPaymentLabel, getStatusLabel, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { Order, OrderStatus } from '../../types';
import { Icon } from '../Icon';

interface AdminOrderCardProps {
  order: Order;
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

export function AdminOrderCard({ order, onUpdateStatus }: AdminOrderCardProps) {
  const { lang } = useStore();
  const dict = I18N[lang];
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const digitsPhone = order.phone.replace(/\D/g, '');
  const waPhone = digitsPhone.startsWith('0') ? `92${digitsPhone.slice(1)}` : digitsPhone;
  const mapsQuery = encodeURIComponent(order.address);

  const statusTone =
    order.status === 'Order Placed'
      ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
      : order.status === 'Accepted'
      ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200'
      : order.status === 'Packed'
      ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200'
      : order.status === 'Out for Delivery'
      ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary'
      : order.status === 'Delivered'
      ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200'
      : 'bg-error/15 text-error';

  return (
    <>
      <article className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant shadow-xs p-4 flex flex-col gap-3 text-start">
        {/* Header with Bold Customer Full Name + Call / WhatsApp */}
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono font-bold text-sm text-light-primary dark:text-dark-primary">
                {order.id}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-label font-bold ${statusTone}`}>
                {getStatusLabel(order.status, lang)}
              </span>
            </div>
            <p className="font-headline font-bold text-base sm:text-lg text-light-on-surface dark:text-dark-on-surface mt-1">
              {order.customerName}
            </p>
            <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {order.phone} • {order.dateLabel} {order.createdAt} • {order.slot}
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <a
              href={`tel:${digitsPhone}`}
              className="px-2.5 py-1.5 rounded-lg border border-light-primary/40 text-xs font-label font-semibold text-light-primary dark:text-dark-primary flex items-center gap-1 hover:bg-light-primary-container/40"
            >
              <Icon name="call" size={14} />
              <span>{dict.callBtn}</span>
            </a>
            <a
              href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                `Assalam-o-Alaikum ${order.customerName}, your Jugnoo Karyana Store order ${order.id} is currently: ${order.status}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-label font-semibold flex items-center gap-1 hover:opacity-95"
            >
              <Icon name="chat" size={14} />
              <span>{dict.whatsappBtn}</span>
            </a>
          </div>
        </div>

        {/* Address & Maps */}
        <div className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-xs flex flex-col gap-1">
          <p className="text-light-on-surface dark:text-dark-on-surface flex items-start gap-1.5">
            <Icon name="location_on" size={15} className="text-light-primary dark:text-dark-primary shrink-0 mt-0.5" />
            <span>{order.address}</span>
          </p>
          {order.note && (
            <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant ps-5">
              Note: {order.note}
            </p>
          )}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noreferrer"
            className="ps-5 inline-flex items-center gap-1 text-light-primary dark:text-dark-primary font-label font-semibold hover:underline w-fit"
          >
            <Icon name="map" size={13} />
            <span>{dict.openMapsPin}</span>
          </a>
        </div>

        {/* Itemized List */}
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] font-label font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {dict.itemizedBill}
          </p>
          <div className="divide-y divide-light-outline-variant/70 dark:divide-dark-outline-variant/70 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
            {order.items.map((item, idx) => (
              <div
                key={`${order.id}-${idx}`}
                className="px-3 py-1.5 flex items-center justify-between gap-2 text-xs bg-light-surface dark:bg-dark-surface"
              >
                <span className="text-light-on-surface dark:text-dark-on-surface">
                  <strong>{item.qty}x</strong> {item.name}{' '}
                  <span className="text-light-on-surface-variant font-mono">({item.weight})</span>
                </span>
                <span className="font-mono font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Rs. {(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment & Screenshot */}
        <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
          <div className="flex items-center gap-2.5">
            {order.receipt && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="w-12 h-12 rounded-lg overflow-hidden border-2 border-light-secondary shrink-0 hover:opacity-85 transition-opacity"
                title="View payment screenshot"
              >
                <img src={order.receipt} alt="Payment proof" className="w-full h-full object-cover" />
              </button>
            )}
            <div className="flex flex-col">
              <span className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
                {getPaymentLabel(order.paymentMethod, lang)}{' '}
                {order.paymentMethod === 'COD' ? `— ${dict.collectCash}` : `— ${dict.paidLabel}`}
              </span>
              {order.tid && (
                <span className="font-mono text-[11px] text-light-primary dark:text-dark-primary">
                  TID: {order.tid}
                </span>
              )}
              {order.receipt && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="text-[11px] font-label font-semibold text-light-secondary hover:underline w-fit"
                >
                  View Screenshot
                </button>
              )}
            </div>
          </div>

          <div className="text-end">
            <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              {dict.grandTotal}
            </span>
            <span className="font-mono font-bold text-lg text-light-primary dark:text-dark-primary">
              Rs. {order.total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Clear Status Buttons: Accept, Pack, Dispatch, Deliver, Cancel */}
        <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
          {order.status === 'Order Placed' && (
            <button
              type="button"
              onClick={() => onUpdateStatus(order.id, 'Accepted')}
              className="px-3 py-1.5 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-headline font-bold flex items-center gap-1"
            >
              <Icon name="thumb_up" size={14} />
              <span>{dict.acceptBtn}</span>
            </button>
          )}
          {(order.status === 'Order Placed' || order.status === 'Accepted') && (
            <button
              type="button"
              onClick={() => onUpdateStatus(order.id, 'Packed')}
              className="px-3 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-label font-semibold flex items-center gap-1"
            >
              <Icon name="inventory_2" size={14} />
              <span>{dict.packBtn}</span>
            </button>
          )}
          {(order.status === 'Accepted' || order.status === 'Packed') && (
            <button
              type="button"
              onClick={() => onUpdateStatus(order.id, 'Out for Delivery')}
              className="px-3 py-1.5 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-headline font-bold flex items-center gap-1"
            >
              <Icon name="two_wheeler" size={14} />
              <span>{dict.dispatchRider}</span>
            </button>
          )}
          {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
            <button
              type="button"
              onClick={() => onUpdateStatus(order.id, 'Delivered')}
              className="px-3 py-1.5 rounded-lg border border-light-primary text-light-primary dark:text-dark-primary text-xs font-label font-semibold flex items-center gap-1 hover:bg-light-primary-container/40"
            >
              <Icon name="check_circle" size={14} />
              <span>{dict.markDelivered}</span>
            </button>
          )}
          {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
            <button
              type="button"
              onClick={() => onUpdateStatus(order.id, 'Cancelled')}
              className="ms-auto px-3 py-1.5 rounded-lg border border-error/40 text-error text-xs font-label font-semibold hover:bg-error/10"
            >
              {dict.cancelBtn}
            </button>
          )}
          {order.status === 'Cancelled' && (
            <button
              type="button"
              onClick={() => onUpdateStatus(order.id, 'Order Placed')}
              className="px-3 py-1.5 rounded-lg border border-light-outline-variant text-xs font-label font-semibold hover:border-light-primary"
            >
              {dict.reopenOrder}
            </button>
          )}
        </div>
      </article>

      {lightboxOpen && order.receipt && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="bg-light-surface dark:bg-dark-surface rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-light-outline-variant dark:border-dark-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant">
              <div className="text-start">
                <p className="font-mono font-bold text-sm text-light-on-surface dark:text-dark-on-surface">
                  {order.id} • {getPaymentLabel(order.paymentMethod, lang)}
                </p>
                {order.tid && (
                  <p className="font-mono text-xs text-light-primary dark:text-dark-primary">
                    TID: {order.tid}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center"
              >
                <Icon name="close" size={18} />
              </button>
            </div>
            <div className="p-4 bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <img
                src={order.receipt}
                alt="Full payment receipt"
                className="w-full max-h-[70vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
