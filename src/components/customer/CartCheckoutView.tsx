import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  getCategoryIcon,
  getPaymentLabel,
  getProductLabel,
  I18N,
} from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import type { Order, PaymentMethod } from '../../types';
import { formatBytes, processImageUpload } from '../../utils/imageUpload';
import { Icon } from '../Icon';

interface CartCheckoutViewProps {
  onBack: () => void;
  onOrderPlaced: (order: Order) => void;
}

const PAYMENT_OPTIONS: Array<{ id: PaymentMethod; icon: string }> = [
  { id: 'COD', icon: 'payments' },
  { id: 'JazzCash', icon: 'account_balance_wallet' },
  { id: 'EasyPaisa', icon: 'account_balance_wallet' },
  { id: 'Bank Transfer', icon: 'account_balance' },
];

export function CartCheckoutView({ onBack, onOrderPlaced }: CartCheckoutViewProps) {
  const {
    cart,
    products,
    promos,
    updateCart,
    settings,
    user,
    lang,
    cartSubtotal,
    cartDeliveryFee,
    cartPromoDiscount,
    cartGrandTotal,
    activePromo,
    applyPromo,
    removePromo,
    placeOrder,
    showToast,
  } = useStore();
  const dict = I18N[lang];

  const [customerName, setCustomerName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [note, setNote] = useState('');
  const [slot, setSlot] = useState('Express • 45m');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [tid, setTid] = useState('');
  const [receipt, setReceipt] = useState('');
  const [receiptUploading, setReceiptUploading] = useState(false);
  const [gpsAttached, setGpsAttached] = useState(Boolean(user.gpsAttached));
  const [promoInput, setPromoInput] = useState('');
  const receiptInputRef = useRef<HTMLInputElement | null>(null);

  const activeOffers = useMemo(() => promos.filter((p) => p.active), [promos]);

  const ownerDigits = (settings.ownerPhone || '03001234567').replace(/\D/g, '');
  const ownerWa = ownerDigits.startsWith('0') ? `92${ownerDigits.slice(1)}` : ownerDigits;

  const slots = [
    { id: 'Express • 45m', label: dict.slotExpress, sub: dict.slotExpressSub },
    { id: 'Scheduled • Morning', label: dict.slotMorning, sub: dict.slotMorningSub },
    { id: 'Scheduled • Evening', label: dict.slotEvening, sub: dict.slotEveningSub },
  ];

  const walletDetail =
    paymentMethod === 'JazzCash'
      ? settings.jazzcash
      : paymentMethod === 'EasyPaisa'
      ? settings.easypaisa
      : settings.bank;

  const remainingForFree = Math.max(0, settings.freeThreshold - cartSubtotal);

  const handleReceiptUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setReceiptUploading(true);
    try {
      const compressed = await processImageUpload(file, {
        maxDimension: 900,
        quality: 0.75,
      });
      setReceipt(compressed);
      showToast('Payment screenshot uploaded!');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to upload screenshot.';
      showToast(msg, 'error');
    } finally {
      setReceiptUploading(false);
    }
  };

  const validateCheckout = (): boolean => {
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      showToast('Please fill Name, Phone Number, and Delivery Address.', 'error');
      return false;
    }
    if (!paymentMethod) {
      showToast(dict.selectPaymentPrompt, 'error');
      return false;
    }
    if (paymentMethod === 'Bank Transfer' && !receipt) {
      showToast('Please upload your Bank Transfer payment screenshot.', 'error');
      return false;
    }
    if (
      (paymentMethod === 'JazzCash' || paymentMethod === 'EasyPaisa') &&
      !tid.trim() &&
      !receipt
    ) {
      showToast(`Please upload ${paymentMethod} screenshot or enter Transaction ID (TID).`, 'error');
      return false;
    }
    return true;
  };

  const handleAppOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!validateCheckout() || !paymentMethod) return;

    const order = placeOrder({
      customerName,
      phone,
      address,
      note,
      slot,
      paymentMethod,
      tid,
      receipt,
      gpsAttached,
      channel: 'app',
    });
    if (order) {
      onOrderPlaced(order);
    }
  };

  // Pre-filled itemized WhatsApp order message
  const whatsappUrl = useMemo(() => {
    const itemsText = cart
      .map((item, i) => {
        const prod = products.find((p) => p.id === item.productId);
        const label = prod ? prod.name : item.name;
        return `${i + 1}. ${label} (${item.weight}) x${item.qty} = Rs. ${(
          item.price * item.qty
        ).toLocaleString()}`;
      })
      .join('\n');

    const msg = [
      `*${settings.storeName} — New Order*`,
      `----------------------`,
      `Customer: ${customerName.trim() || 'N/A'}`,
      `Phone: ${phone.trim() || 'N/A'}`,
      `Address: ${address.trim() || 'N/A'}`,
      `Slot: ${slot}`,
      note.trim() ? `Note: ${note.trim()}` : '',
      `Payment: ${paymentMethod || 'Not selected'}${tid.trim() ? ` (TID: ${tid.trim()})` : ''}`,
      receipt ? `Receipt Screenshot: Attached in app` : '',
      `----------------------`,
      `*Items:*`,
      itemsText,
      `----------------------`,
      `Subtotal: Rs. ${cartSubtotal.toLocaleString()}`,
      cartPromoDiscount > 0 ? `Discount (${activePromo?.code || 'Promo'}): -Rs. ${cartPromoDiscount.toLocaleString()}` : '',
      `Delivery Fee: ${cartDeliveryFee === 0 ? 'FREE' : `Rs. ${cartDeliveryFee}`}`,
      `*Grand Total: Rs. ${cartGrandTotal.toLocaleString()}*`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${ownerWa}?text=${encodeURIComponent(msg)}`;
  }, [
    cart,
    products,
    settings.storeName,
    customerName,
    phone,
    address,
    slot,
    note,
    paymentMethod,
    tid,
    receipt,
    cartSubtotal,
    cartPromoDiscount,
    activePromo?.code,
    cartDeliveryFee,
    cartGrandTotal,
    ownerWa,
  ]);

  return (
    <div className="flex flex-col pb-24 min-h-full bg-light-surface-container-low dark:bg-dark-surface-container-low">
      <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-4 py-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
          aria-label="Back"
        >
          <Icon name="arrow_back" size={19} />
        </button>
        <h1 className="font-headline font-bold text-lg text-light-on-surface dark:text-dark-on-surface">
          {dict.cartTitle}
        </h1>
      </header>

      <div className="max-w-3xl mx-auto w-full p-4 flex flex-col gap-4">
        {cart.length === 0 ? (
          <div className="bg-light-surface dark:bg-dark-surface rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center">
              <Icon name="shopping_basket" size={30} />
            </div>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs">
              {dict.emptyCart}
            </p>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 rounded-xl bg-light-secondary text-light-on-secondary font-headline font-bold text-sm"
            >
              {dict.allGroceries}
            </button>
          </div>
        ) : (
          <form onSubmit={handleAppOrder} className="flex flex-col gap-4">
            {/* Free Delivery Progress */}
            {remainingForFree > 0 ? (
              <div className="p-3 rounded-xl bg-light-secondary-container dark:bg-dark-secondary-container border border-light-secondary/40 text-light-on-secondary-container dark:text-dark-on-secondary-container text-xs font-label font-semibold flex items-center gap-2">
                <Icon name="local_shipping" size={17} />
                <span>{dict.freeDeliveryUnlock(remainingForFree)}</span>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-light-primary-container dark:bg-dark-primary-container border border-light-primary/30 text-light-primary dark:text-dark-primary text-xs font-label font-semibold flex items-center gap-2">
                <Icon name="check_circle" size={17} filled />
                <span>{dict.promoStrip(settings.freeThreshold)}</span>
              </div>
            )}

            {/* Basket Items */}
            <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
              <h2 className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface text-start">
                {dict.yourBasket} ({dict.itemsCount(cart.reduce((s, c) => s + c.qty, 0))})
              </h2>
              <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {cart.map((item) => {
                  const prod = products.find((p) => p.id === item.productId);
                  const displayName = prod ? getProductLabel(prod, lang) : item.name;
                  const imgSrc = prod?.image ?? item.image;
                  return (
                    <div
                      key={`${item.productId}-${item.weight}`}
                      className="py-2.5 flex items-center gap-3"
                    >
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={displayName}
                          className="w-14 h-14 rounded-lg object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-lg bg-light-primary-container/70 dark:bg-dark-primary-container/60 text-light-primary dark:text-dark-primary border border-light-outline-variant shrink-0 flex items-center justify-center">
                          <Icon name={getCategoryIcon(prod?.category || '')} size={24} />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 text-start">
                        <p className="font-title font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                          {displayName}
                        </p>
                        <p className="text-[11px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {item.weight} • Rs. {item.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 bg-light-surface-container dark:bg-dark-surface-container rounded-lg p-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateCart(item.productId, item.weight, -1)}
                          className="w-7 h-7 rounded bg-light-surface dark:bg-dark-surface flex items-center justify-center text-light-primary dark:text-dark-primary shadow-xs"
                        >
                          <Icon name="remove" size={15} />
                        </button>
                        <span className="font-mono font-bold text-xs min-w-[20px] text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCart(item.productId, item.weight, 1)}
                          className="w-7 h-7 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center"
                        >
                          <Icon name="add" size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Delivery Details */}
            <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3 text-start">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface">
                  {dict.deliveryDetails}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setGpsAttached((v) => !v);
                    showToast(!gpsAttached ? dict.gpsAttached : 'GPS pin removed', 'info');
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-label font-semibold flex items-center gap-1 border ${
                    gpsAttached
                      ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary border-light-primary/30'
                      : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  <Icon name="my_location" size={13} />
                  <span>{gpsAttached ? dict.gpsAttached : dict.attachGps}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {dict.fullName}
                  </label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {dict.mobileNumber}
                  </label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm font-mono text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {dict.deliveryAddress}
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="p-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {dict.orderNote}
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={dict.orderNotePlaceholder}
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5 pt-1">
                <span className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {dict.slotLabel}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {slots.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlot(s.id)}
                      className={`p-2 rounded-lg border text-center transition-colors ${
                        slot === s.id
                          ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/60 dark:bg-dark-primary-container/60 text-light-primary dark:text-dark-primary'
                          : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant'
                      }`}
                    >
                      <p className="text-xs font-label font-bold">{s.label}</p>
                      <p className="text-[10px] opacity-85">{s.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Mandatory Payment Method + Screenshot Upload + Call Owner Button */}
            <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3 text-start">
              <div>
                <h2 className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface">
                  {dict.paymentMethod}
                </h2>
                {!paymentMethod && (
                  <p className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                    {dict.selectPaymentPrompt}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PAYMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-2.5 rounded-xl border-2 flex flex-col items-center gap-1 text-center transition-all ${
                      paymentMethod === opt.id
                        ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/70 dark:bg-dark-primary-container/60 text-light-primary dark:text-dark-primary font-bold'
                        : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-secondary'
                    }`}
                  >
                    <Icon name={opt.icon} size={19} />
                    <span className="text-[11px] font-label leading-tight">
                      {getPaymentLabel(opt.id, lang)}
                    </span>
                  </button>
                ))}
              </div>

              {paymentMethod && paymentMethod !== 'COD' && (
                <div className="mt-1 p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-secondary/60 flex flex-col gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {dict.sendToWallet(getPaymentLabel(paymentMethod, lang))}
                    </span>
                    <span className="font-mono font-bold text-sm text-light-primary dark:text-dark-primary">
                      {walletDetail}
                    </span>
                  </div>

                  {paymentMethod !== 'Bank Transfer' && (
                    <input
                      type="text"
                      dir="ltr"
                      value={tid}
                      onChange={(e) => setTid(e.target.value)}
                      placeholder={dict.tidPlaceholder}
                      className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface font-mono text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                    />
                  )}

                  <input
                    ref={receiptInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleReceiptUpload}
                    className="hidden"
                  />

                  {receipt ? (
                    <div className="rounded-xl border border-light-primary/40 bg-light-surface dark:bg-dark-surface p-2.5 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-label font-semibold text-light-primary dark:text-dark-primary">
                          <Icon name="check_circle" size={16} filled />
                          {dict.receiptReady}
                        </span>
                        <span className="font-mono text-[10px] text-light-on-surface-variant">
                          {formatBytes(receipt)}
                        </span>
                      </div>
                      <img
                        src={receipt}
                        alt="Payment receipt preview"
                        className="w-full max-h-56 object-contain rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => receiptInputRef.current?.click()}
                          className="flex-1 h-9 rounded-lg border border-light-primary text-light-primary dark:text-dark-primary text-xs font-label font-semibold flex items-center justify-center gap-1.5"
                        >
                          <Icon name="upload_file" size={15} />
                          {dict.changeReceipt}
                        </button>
                        <button
                          type="button"
                          onClick={() => setReceipt('')}
                          className="px-3 h-9 rounded-lg border border-error/40 text-error text-xs font-label font-semibold"
                        >
                          {dict.removeReceipt}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={receiptUploading}
                      onClick={() => receiptInputRef.current?.click()}
                      className="w-full h-11 rounded-lg border-2 border-dashed border-light-secondary bg-light-secondary-container/40 dark:bg-dark-secondary-container/30 text-light-on-secondary-container dark:text-dark-on-secondary-container text-xs font-label font-semibold flex items-center justify-center gap-2 hover:bg-light-secondary-container/70"
                    >
                      <Icon name="upload_file" size={18} />
                      <span>
                        {receiptUploading ? 'Compressing image...' : dict.uploadReceipt}
                      </span>
                    </button>
                  )}

                  {/* Call Owner to Confirm Payment */}
                  <a
                    href={`tel:${ownerDigits}`}
                    className="w-full h-10 rounded-lg border border-light-primary bg-light-surface dark:bg-dark-surface text-light-primary dark:text-dark-primary text-xs font-label font-bold flex items-center justify-center gap-2 hover:bg-light-primary-container/50 transition-colors"
                  >
                    <Icon name="call" size={16} />
                    <span>
                      {dict.callOwnerConfirmPayment} ({settings.ownerPhone || '0300-1234567'})
                    </span>
                  </a>
                </div>
              )}
            </section>

            {/* Bill Summary & Two Order Choices (App vs WhatsApp) */}
            <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3 text-start">
              <h2 className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface">
                {dict.billSummary}
              </h2>

              {activeOffers.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {activeOffers.map((pr) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => applyPromo(pr.code)}
                      className="px-2.5 py-1 rounded-full border border-light-secondary bg-light-secondary-container/60 text-light-on-secondary-container font-mono text-[10px] font-bold hover:opacity-85"
                    >
                      {pr.code}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={dict.promoPlaceholder}
                  className="flex-1 h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs uppercase text-light-on-surface dark:text-dark-on-surface"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (promoInput.trim() && applyPromo(promoInput)) {
                      setPromoInput('');
                    }
                  }}
                  className="px-4 h-10 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label font-semibold text-xs"
                >
                  {dict.applyBtn}
                </button>
              </div>

              {activePromo && (
                <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary text-xs font-label font-semibold">
                  <span>
                    {activePromo.code} (-Rs. {cartPromoDiscount.toLocaleString()})
                  </span>
                  <button type="button" onClick={removePromo} className="hover:underline">
                    {dict.removeReceipt}
                  </button>
                </div>
              )}

              <div className="flex flex-col gap-1.5 text-sm border-t border-light-outline-variant dark:border-dark-outline-variant pt-3">
                <div className="flex justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span>{dict.subtotal}</span>
                  <span className="font-mono">Rs. {cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span>{dict.deliveryCharges}</span>
                  <span className="font-mono font-semibold text-light-primary dark:text-dark-primary">
                    {cartDeliveryFee === 0 ? dict.freeLabel : `Rs. ${cartDeliveryFee}`}
                  </span>
                </div>
                {cartPromoDiscount > 0 && (
                  <div className="flex justify-between text-light-primary dark:text-dark-primary">
                    <span>{dict.promoDiscount}</span>
                    <span className="font-mono">-Rs. {cartPromoDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-base pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface">
                  <span>{dict.grandTotal}</span>
                  <span className="font-mono text-light-primary dark:text-dark-primary">
                    Rs. {cartGrandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Dual Checkout Choice: App vs WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <button
                  type="submit"
                  className="h-12 rounded-xl bg-light-secondary hover:opacity-95 text-light-on-secondary font-headline font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-opacity"
                >
                  <Icon name="shopping_bag" size={18} />
                  <span>{dict.orderViaApp}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    if (!validateCheckout()) {
                      e.preventDefault();
                    }
                  }}
                  className="h-12 rounded-xl bg-light-primary dark:bg-dark-primary hover:opacity-95 text-light-on-primary dark:text-dark-on-primary font-headline font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-opacity"
                >
                  <Icon name="chat" size={18} />
                  <span>{dict.orderViaWhatsapp}</span>
                </a>
              </div>
            </section>
          </form>
        )}
      </div>
    </div>
  );
}
