import { useState, type FormEvent } from 'react';
import { AREAS, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import { BrandLogo } from '../BrandLogo';
import { Icon } from '../Icon';

interface OnboardingLoginViewProps {
  mode?: 'setup' | 'account';
  onSaved: () => void;
  onOpenAdmin?: () => void;
}

export function OnboardingLoginView({
  mode = 'account',
  onSaved,
  onOpenAdmin,
}: OnboardingLoginViewProps) {
  const { user, settings, lang, completeCustomerSetup, showToast } = useStore();
  const dict = I18N[lang];

  const [name, setName] = useState(user.name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [address, setAddress] = useState(user.address || '');
  const [area, setArea] = useState(user.area || AREAS[0]);
  const [gpsAttached, setGpsAttached] = useState(Boolean(user.gpsAttached));

  const isSetup = mode === 'setup';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Please enter your Full Name.', 'error');
      return;
    }
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      showToast('Please enter a valid Phone Number (e.g. 0300-1234567).', 'error');
      return;
    }
    if (!address.trim()) {
      showToast('Please enter your Complete Delivery Address.', 'error');
      return;
    }

    completeCustomerSetup({ name, phone, address, area, gpsAttached });
    onSaved();
  };

  return (
    <div className="min-h-full bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col justify-between p-4 sm:p-6 pb-20">
      <div className="max-w-md mx-auto w-full flex flex-col gap-5 pt-2">
        <div className="flex flex-col items-center text-center gap-2 pt-2">
          <BrandLogo
            customLogo={settings.storeLogo}
            variant="cart"
            size="lg"
            className="ring-2 ring-light-secondary/50 shadow-md"
          />
          <h1 className="font-headline font-bold text-2xl text-light-primary dark:text-dark-primary tracking-tight">
            {settings.storeName}
          </h1>
          <p className="text-xs sm:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs">
            {dict.tagline}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-light-surface dark:bg-dark-surface rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant shadow-sm p-5 flex flex-col gap-4 text-start"
        >
          <div>
            <h2 className="font-headline font-bold text-lg text-light-on-surface dark:text-dark-on-surface">
              {isSetup ? dict.setupTitle : dict.accountTitle}
            </h2>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5 leading-relaxed">
              {isSetup ? dict.setupSub : dict.accountSub}
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.fullName}
            </label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Muhammad Ahmed"
              className="h-11 px-3.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.mobileNumber}
            </label>
            <div
              dir="ltr"
              className="flex items-center h-11 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden focus-within:border-light-primary"
            >
              <span className="px-3 h-full flex items-center gap-1 font-mono text-xs font-bold border-r border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary">
                PK +92
              </span>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0300-1234567"
                className="flex-1 h-full px-3 bg-transparent font-mono text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
              Area / Sector
            </label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="h-11 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
            >
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.deliveryAddress}
              </label>
              <button
                type="button"
                onClick={() => {
                  const next = !gpsAttached;
                  setGpsAttached(next);
                  showToast(next ? dict.gpsAttached : 'GPS pin removed', 'info');
                }}
                className={`px-2 py-0.5 rounded-full text-[10px] font-label font-semibold flex items-center gap-1 border ${
                  gpsAttached
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary border-light-primary/40'
                    : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant'
                }`}
              >
                <Icon name="my_location" size={12} />
                <span>{gpsAttached ? dict.gpsAttached : dict.attachGps}</span>
              </button>
            </div>
            <textarea
              required
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House #, Street #, Block / Landmark"
              className="p-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-light-secondary hover:opacity-95 text-light-on-secondary font-headline font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-opacity"
          >
            <Icon name="check_circle" size={18} />
            <span>{isSetup ? dict.setupSaveBtn : dict.saveAccountBtn}</span>
          </button>

          <div className="p-2.5 rounded-lg bg-light-primary-container/60 dark:bg-dark-primary-container/50 border border-light-primary/20 flex items-start gap-2 text-[11px] text-light-primary dark:text-dark-primary">
            <Icon name="verified_user" size={16} className="shrink-0 mt-0.5" />
            <span>{dict.setupPrivacyBadge}</span>
          </div>
        </form>
      </div>

      <div className="max-w-md mx-auto w-full pt-5 flex flex-col items-center gap-2">
        <p className="text-[11px] text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {dict.trustFooter}
        </p>
        {onOpenAdmin && (
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-[11px] font-label text-light-on-surface-variant/80 dark:text-dark-on-surface-variant/80 hover:text-light-primary dark:hover:text-dark-primary underline-offset-2 hover:underline transition-colors"
          >
            <Icon name="admin_panel_settings" size={13} />
            <span>{dict.ownerPortalLink}</span>
          </button>
        )}
      </div>
    </div>
  );
}
