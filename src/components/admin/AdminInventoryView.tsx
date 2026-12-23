import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CATEGORIES,
  getCategoryIcon,
  getCategoryLabel,
  getProductLabel,
  I18N,
} from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import { formatBytes, processImageUpload } from '../../utils/imageUpload';
import { BrandLogo } from '../BrandLogo';
import { Icon } from '../Icon';

interface AdminInventoryViewProps {
  mode?: 'inventory' | 'settings' | 'both';
}

export function AdminInventoryView({ mode = 'both' }: AdminInventoryViewProps) {
  const {
    products,
    promos,
    settings,
    lang,
    addProduct,
    updateProduct,
    deleteProduct,
    updateProductPrice,
    toggleProductStock,
    updateProductPhoto,
    removeProductPhoto,
    addPromo,
    togglePromoActive,
    deletePromo,
    updateSettings,
    resetDemoData,
    showToast,
  } = useStore();
  const dict = I18N[lang];

  // Add Product Form
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('0');
  const [unit, setUnit] = useState('1kg');
  const [photo, setPhoto] = useState('');
  const [photoLoading, setPhotoLoading] = useState(false);
  const newPhotoInputRef = useRef<HTMLInputElement | null>(null);

  // Per-row photo upload helper
  const [uploadingProductId, setUploadingProductId] = useState<string | null>(null);
  const rowFileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingProductIdRef = useRef<string | null>(null);

  // Inline price & discount edits
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});
  const [discountDrafts, setDiscountDrafts] = useState<Record<string, string>>({});

  // Store settings & logo
  const [storeName, setStoreName] = useState(settings.storeName);
  const [ownerPhone, setOwnerPhone] = useState(settings.ownerPhone || '0300-1234567');
  const [storeLogoDraft, setStoreLogoDraft] = useState(settings.storeLogo);
  const [logoLoading, setLogoLoading] = useState(false);
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  const [minOrder, setMinOrder] = useState(String(settings.minimumOrder));
  const [deliveryFee, setDeliveryFee] = useState(String(settings.deliveryFee));
  const [freeThreshold, setFreeThreshold] = useState(String(settings.freeThreshold));
  const [jazzcash, setJazzcash] = useState(settings.jazzcash);
  const [easypaisa, setEasypaisa] = useState(settings.easypaisa);
  const [bank, setBank] = useState(settings.bank);
  const [adminPassword, setAdminPassword] = useState(settings.adminPassword || 'jugnoo123');

  useEffect(() => {
    setStoreName(settings.storeName);
    setOwnerPhone(settings.ownerPhone || '0300-1234567');
    setStoreLogoDraft(settings.storeLogo);
    setMinOrder(String(settings.minimumOrder));
    setDeliveryFee(String(settings.deliveryFee));
    setFreeThreshold(String(settings.freeThreshold));
    setJazzcash(settings.jazzcash);
    setEasypaisa(settings.easypaisa);
    setBank(settings.bank);
    setAdminPassword(settings.adminPassword || 'jugnoo123');
  }, [settings]);

  // Promo creation
  const [showPromoForm, setShowPromoForm] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoDesc, setPromoDesc] = useState('');
  const [promoValue, setPromoValue] = useState('150');
  const [promoMin, setPromoMin] = useState('1000');

  const handleNewProductPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setPhotoLoading(true);
    try {
      const compressed = await processImageUpload(file, {
        maxDimension: 600,
        quality: 0.78,
      });
      setPhoto(compressed);
      showToast('Product photo ready to save!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load photo.', 'error');
    } finally {
      setPhotoLoading(false);
    }
  };

  const handleAddProduct = (e: FormEvent) => {
    e.preventDefault();
    const numPrice = Number(price);
    if (!name.trim() || !numPrice || numPrice <= 0) {
      showToast('Please enter product name and a valid price.', 'error');
      return;
    }
    const ok = addProduct({
      name: name.trim(),
      nameRo: name.trim(),
      nameUr: name.trim(),
      subtitleUr: `${category} • Fresh Karyana Stock`,
      keywords: `${name} ${category}`.toLowerCase(),
      category,
      subCategory: unit.trim() || 'Pack',
      basePrice: Math.round(numPrice),
      unit: unit.trim() || '1kg',
      discount: Math.max(0, Math.min(90, Number(discount) || 0)),
      inStock: true,
      featured: true,
      image: photo || '', // Empty => crisp default category icon!
      variants: [{ label: unit.trim() || '1kg', price: Math.round(numPrice) }],
    });
    if (ok) {
      setName('');
      setPrice('');
      setDiscount('0');
      setUnit('1kg');
      setPhoto('');
    }
  };

  const triggerProductPhotoUpload = (productId: string) => {
    pendingProductIdRef.current = productId;
    rowFileInputRef.current?.click();
  };

  const handleRowPhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    const productId = pendingProductIdRef.current;
    if (!file || !productId) return;

    setUploadingProductId(productId);
    try {
      const compressed = await processImageUpload(file, {
        maxDimension: 600,
        quality: 0.78,
      });
      updateProductPhoto(productId, compressed);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to upload product photo.', 'error');
    } finally {
      setUploadingProductId(null);
      pendingProductIdRef.current = null;
    }
  };

  const handleStoreLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setLogoLoading(true);
    try {
      const compressed = await processImageUpload(file, {
        maxDimension: 320,
        quality: 0.85,
        preservePng: true,
      });
      setStoreLogoDraft(compressed);
      updateSettings({ storeLogo: compressed });
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to upload store logo.', 'error');
    } finally {
      setLogoLoading(false);
    }
  };

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    if (adminPassword.trim().length < 4) {
      showToast('Admin password must be at least 4 characters.', 'error');
      return;
    }
    updateSettings({
      storeName: storeName.trim() || 'Jugnoo Karyana Store',
      ownerPhone: ownerPhone.trim() || '0300-1234567',
      storeLogo: storeLogoDraft,
      minimumOrder: Math.max(0, Number(minOrder) || 0),
      deliveryFee: Math.max(0, Number(deliveryFee) || 0),
      freeThreshold: Math.max(0, Number(freeThreshold) || 0),
      jazzcash: jazzcash.trim(),
      easypaisa: easypaisa.trim(),
      bank: bank.trim(),
      adminPassword: adminPassword.trim(),
    });
  };

  const handleCreatePromo = (e: FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    addPromo({
      code: promoCode.trim().toUpperCase(),
      description: promoDesc.trim() || `Flat Rs. ${promoValue} off`,
      type: 'flat',
      value: Math.max(1, Number(promoValue) || 100),
      minOrder: Math.max(0, Number(promoMin) || 500),
      active: true,
    });
    setPromoCode('');
    setPromoDesc('');
    setShowPromoForm(false);
  };

  const showInventory = mode === 'inventory' || mode === 'both';
  const showSettings = mode === 'settings' || mode === 'both';

  return (
    <div className="flex flex-col gap-5 text-start">
      <input
        ref={rowFileInputRef}
        type="file"
        accept="image/*"
        onChange={handleRowPhotoChange}
        className="hidden"
      />

      {showInventory && (
        <>
          {/* Add New Product */}
          <form
            onSubmit={handleAddProduct}
            className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-4 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
                  {dict.addNewProductTitle}
                </h2>
                <p className="text-[11px] text-light-primary dark:text-dark-primary font-label font-semibold">
                  {dict.syncsLive}
                </p>
              </div>
              <Icon name="add_business" size={22} className="text-light-primary dark:text-dark-primary" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="flex flex-col gap-1 lg:col-span-2">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.productName}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Besan Flour"
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.categoryLabel}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {getCategoryLabel(c, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.livePriceLabel}
                </label>
                <input
                  required
                  type="number"
                  min={1}
                  dir="ltr"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="240"
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm text-light-on-surface dark:text-dark-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                    {dict.unitLabel}
                  </label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="1kg"
                    className="h-10 px-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                    {dict.discountLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    dir="ltr"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="h-10 px-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
              <div className="flex items-center gap-3 flex-wrap">
                <input
                  ref={newPhotoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleNewProductPhoto}
                  className="hidden"
                />
                {photo ? (
                  <div className="flex items-center gap-2.5 p-1.5 pe-3 rounded-xl border border-light-primary/40 bg-light-primary-container/30">
                    <img
                      src={photo}
                      alt="New product preview"
                      className="w-12 h-12 rounded-lg object-cover border border-light-outline-variant"
                    />
                    <div className="flex flex-col">
                      <span className="font-mono text-[11px] font-semibold text-light-primary dark:text-dark-primary">
                        {formatBytes(photo)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => newPhotoInputRef.current?.click()}
                          className="text-[11px] font-label font-semibold underline"
                        >
                          {dict.changePhoto}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhoto('')}
                          className="text-[11px] font-label font-semibold text-error hover:underline"
                        >
                          {dict.removePhotoIcon}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={photoLoading}
                    onClick={() => newPhotoInputRef.current?.click()}
                    className="h-10 px-4 rounded-lg border-2 border-dashed border-light-secondary bg-light-secondary-container/40 text-light-on-secondary-container dark:text-dark-on-secondary-container text-xs font-label font-semibold flex items-center gap-2"
                  >
                    <Icon name="add_a_photo" size={17} />
                    <span>{photoLoading ? 'Compressing...' : dict.uploadPhoto}</span>
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="h-10 px-5 rounded-lg bg-light-secondary hover:opacity-95 text-light-on-secondary text-xs font-headline font-bold shadow-xs"
              >
                {dict.saveProduct}
              </button>
            </div>
          </form>

          {/* Products Catalog with BOTH Upload/Change Photo AND Remove Photo/Use Default Icon */}
          <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-xs">
            <div className="px-4 py-3 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
              <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
                {dict.catalogRatesHeading}
              </h2>
              <span className="font-mono text-xs text-light-on-surface-variant">
                {dict.itemsCount(products.length)}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-low text-[11px] font-label uppercase tracking-wide text-light-on-surface-variant">
                  <tr>
                    <th className="text-start px-4 py-2.5">{dict.productCol}</th>
                    <th className="text-start px-3 py-2.5">{dict.livePriceLabel}</th>
                    <th className="text-start px-3 py-2.5">{dict.discountLabel}</th>
                    <th className="text-start px-3 py-2.5">{dict.stockCol}</th>
                    <th className="text-end px-4 py-2.5">{dict.actionCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                  {products.map((p) => {
                    const priceDraft = priceDrafts[p.id] ?? String(p.basePrice);
                    const discDraft = discountDrafts[p.id] ?? String(p.discount);
                    const isUploading = uploadingProductId === p.id;
                    const fallbackIcon = getCategoryIcon(p.category);

                    return (
                      <tr
                        key={p.id}
                        className="hover:bg-light-surface-container-low/50 dark:hover:bg-dark-surface-container-low/50"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              onClick={() => triggerProductPhotoUpload(p.id)}
                              title={dict.changePhoto}
                              className="relative group w-14 h-14 rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant shrink-0 bg-light-primary-container/60 dark:bg-dark-primary-container/50 flex items-center justify-center text-light-primary dark:text-dark-primary"
                            >
                              {p.image ? (
                                <img
                                  src={p.image}
                                  alt={getProductLabel(p, lang)}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Icon name={fallbackIcon} size={26} />
                              )}
                              <span className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                <Icon name="photo_camera" size={18} />
                              </span>
                            </button>

                            <div className="min-w-0 flex flex-col gap-1">
                              <p className="font-title font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                                {getProductLabel(p, lang)}{' '}
                                <span className="font-mono text-[11px] font-normal text-light-on-surface-variant">
                                  ({p.unit})
                                </span>
                              </p>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <button
                                  type="button"
                                  disabled={isUploading}
                                  onClick={() => triggerProductPhotoUpload(p.id)}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary text-[10px] font-label font-bold hover:opacity-85"
                                >
                                  <Icon name="photo_camera" size={12} />
                                  <span>
                                    {isUploading
                                      ? 'Uploading...'
                                      : p.image
                                      ? dict.changePhoto
                                      : dict.uploadPhoto}
                                  </span>
                                </button>
                                {p.image ? (
                                  <button
                                    type="button"
                                    onClick={() => removeProductPhoto(p.id)}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant text-[10px] font-label font-semibold hover:text-error hover:border-error/40"
                                  >
                                    <Icon name="hide_image" size={12} />
                                    <span>{dict.removePhotoIcon}</span>
                                  </button>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-label text-light-on-surface-variant">
                                    <Icon name="category" size={11} />
                                    {dict.defaultIconBadge}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              min={1}
                              dir="ltr"
                              value={priceDraft}
                              onChange={(e) =>
                                setPriceDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                              }
                              className="w-20 h-8 px-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => updateProductPrice(p.id, Number(priceDraft) || p.basePrice)}
                              className="px-2 h-8 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[11px] font-label font-semibold"
                            >
                              {dict.updateBtn}
                            </button>
                          </div>
                        </td>

                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              min={0}
                              max={90}
                              dir="ltr"
                              value={discDraft}
                              onChange={(e) =>
                                setDiscountDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                              }
                              className="w-14 h-8 px-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateProduct(p.id, {
                                  discount: Math.max(0, Math.min(90, Number(discDraft) || 0)),
                                })
                              }
                              className="px-2 h-8 rounded border border-light-secondary text-light-on-secondary-container dark:text-dark-secondary text-[11px] font-mono font-bold"
                            >
                              %
                            </button>
                          </div>
                        </td>

                        <td className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleProductStock(p.id)}
                            className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap ${
                              p.inStock
                                ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary'
                                : 'bg-error/15 text-error'
                            }`}
                          >
                            {p.inStock ? dict.inStock : dict.outOfStock}
                          </button>
                        </td>

                        <td className="px-4 py-2.5 text-end">
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 rounded-lg text-error hover:bg-error/10"
                            title={dict.deleteBtn}
                            aria-label={dict.deleteBtn}
                          >
                            <Icon name="delete" size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {showSettings && (
        <>
          <form
            onSubmit={handleSaveSettings}
            className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 flex flex-col gap-4 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
                {dict.storeBrandingTitle}
              </h2>
              <Icon name="settings" size={20} className="text-light-primary dark:text-dark-primary" />
            </div>

            {/* Store Logo Upload / Change / Reset */}
            <div className="p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <BrandLogo customLogo={storeLogoDraft} variant="basket" size="lg" />
                <div>
                  <p className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface">
                    {dict.storeLogoLabel}
                  </p>
                  <p className="text-[11px] text-light-on-surface-variant">
                    {storeLogoDraft ? formatBytes(storeLogoDraft) : 'Default Jugnoo Karyana emblem'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleStoreLogoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={logoLoading}
                  onClick={() => logoInputRef.current?.click()}
                  className="h-9 px-3.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-label font-semibold flex items-center gap-1.5"
                >
                  <Icon name="upload" size={16} />
                  <span>{logoLoading ? 'Uploading...' : dict.uploadLogoBtn}</span>
                </button>
                {storeLogoDraft && (
                  <button
                    type="button"
                    onClick={() => {
                      setStoreLogoDraft('');
                      updateSettings({ storeLogo: '' });
                    }}
                    className="h-9 px-3 rounded-lg border border-light-outline-variant text-xs font-label font-semibold text-light-on-surface-variant hover:text-error"
                  >
                    {dict.resetLogoBtn}
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.storeNameLabel}
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.ownerPhoneLabel}
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.jazzcashLabel}
                </label>
                <input
                  type="text"
                  value={jazzcash}
                  onChange={(e) => setJazzcash(e.target.value)}
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.easypaisaLabel}
                </label>
                <input
                  type="text"
                  value={easypaisa}
                  onChange={(e) => setEasypaisa(e.target.value)}
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.bankLabel}
                </label>
                <input
                  type="text"
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-xs"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                  {dict.ownerPasswordLabel}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <h3 className="font-title font-bold text-sm text-light-on-surface dark:text-dark-on-surface mb-2.5">
                {dict.deliveryRulesTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                    {dict.minOrderLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    dir="ltr"
                    value={minOrder}
                    onChange={(e) => setMinOrder(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                    {dict.deliveryFeeLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    dir="ltr"
                    value={deliveryFee}
                    onChange={(e) => setDeliveryFee(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-label font-semibold text-light-on-surface-variant">
                    {dict.freeThresholdLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    dir="ltr"
                    value={freeThreshold}
                    onChange={(e) => setFreeThreshold(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap pt-2">
              <button
                type="submit"
                className="h-10 px-5 rounded-lg bg-light-secondary hover:opacity-95 text-light-on-secondary text-xs font-headline font-bold"
              >
                {dict.saveSettingsBtn}
              </button>
              <button
                type="button"
                onClick={resetDemoData}
                className="h-10 px-4 rounded-lg border border-error/40 text-error text-xs font-label font-semibold hover:bg-error/10"
              >
                {dict.resetDemoBtn}
              </button>
            </div>
          </form>

          {/* Active Discounts & Offers */}
          <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3 shadow-xs">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
                {dict.activePromosTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowPromoForm((v) => !v)}
                className="px-3 py-1.5 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-headline font-bold"
              >
                {dict.createCouponBtn}
              </button>
            </div>

            {showPromoForm && (
              <form
                onSubmit={handleCreatePromo}
                className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant grid grid-cols-1 sm:grid-cols-4 gap-2"
              >
                <input
                  required
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="CODE (e.g. EID300)"
                  className="h-9 px-3 rounded-lg border border-light-outline-variant bg-light-surface dark:bg-dark-surface font-mono text-xs uppercase"
                />
                <input
                  type="text"
                  value={promoDesc}
                  onChange={(e) => setPromoDesc(e.target.value)}
                  placeholder="Description"
                  className="h-9 px-3 rounded-lg border border-light-outline-variant bg-light-surface dark:bg-dark-surface text-xs"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={1}
                    value={promoValue}
                    onChange={(e) => setPromoValue(e.target.value)}
                    placeholder="Value"
                    className="w-1/2 h-9 px-2 rounded-lg border border-light-outline-variant bg-light-surface dark:bg-dark-surface font-mono text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    value={promoMin}
                    onChange={(e) => setPromoMin(e.target.value)}
                    placeholder="Min"
                    className="w-1/2 h-9 px-2 rounded-lg border border-light-outline-variant bg-light-surface dark:bg-dark-surface font-mono text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="h-9 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-label font-bold"
                >
                  {dict.saveCouponBtn}
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {promos.map((pr) => (
                <div
                  key={pr.id}
                  className="p-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-mono font-bold text-xs text-light-primary dark:text-dark-primary">
                      {pr.code}
                    </p>
                    <p className="text-[11px] text-light-on-surface-variant truncate">
                      {pr.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => togglePromoActive(pr.id)}
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        pr.active
                          ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary'
                          : 'bg-light-surface-container-high text-light-on-surface-variant'
                      }`}
                    >
                      {pr.active ? dict.activeLabel : dict.pausedLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePromo(pr.id)}
                      className="w-7 h-7 rounded flex items-center justify-center text-error hover:bg-error/10"
                      aria-label="Delete promo"
                    >
                      <Icon name="delete" size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
