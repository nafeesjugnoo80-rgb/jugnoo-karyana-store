import { useState, type FormEvent } from 'react';
import { I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import { BrandLogo } from '../BrandLogo';
import { Icon } from '../Icon';
import { LanguageSwitcher } from '../LanguageSwitcher';

interface AdminPinGateProps {
  onBackToStore: () => void;
}

export function AdminPinGate({ onBackToStore }: AdminPinGateProps) {
  const { settings, lang, darkMode, toggleDarkMode, verifyAdminPassword, showToast } = useStore();
  const dict = I18N[lang];
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (verifyAdminPassword(password)) {
      setError('');
      showToast('Admin panel unlocked! Session saved on this device.');
    } else {
      setError(dict.invalidPasswordMsg);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col">
      <div className="px-4 py-3 flex items-center justify-between gap-2 max-w-4xl mx-auto w-full">
        <button
          type="button"
          onClick={onBackToStore}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface hover:border-light-primary"
        >
          <Icon name="arrow_back" size={16} />
          <span>{dict.backToStore}</span>
        </button>

        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={toggleDarkMode}
            className="w-8 h-8 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
            aria-label="Toggle dark mode"
          >
            <Icon name={darkMode ? 'light_mode' : 'dark_mode'} size={17} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm bg-light-surface dark:bg-dark-surface rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant shadow-md p-6 flex flex-col items-center gap-4 text-center"
        >
          <BrandLogo
            customLogo={settings.storeLogo}
            variant="basket"
            size="lg"
            className="ring-2 ring-light-secondary/50"
          />
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container text-[10px] font-bold uppercase tracking-wider mb-1.5">
              <Icon name="lock" size={12} />
              {dict.ownerPanelTag}
            </span>
            <h1 className="font-headline font-bold text-xl text-light-primary dark:text-dark-primary">
              {dict.passwordGateTitle}
            </h1>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              {dict.passwordGateSub}
            </p>
          </div>

          <div className="w-full flex flex-col gap-1.5">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder={dict.enterPasswordPlaceholder}
                autoFocus
                className={`w-full h-12 ps-4 pe-11 rounded-xl border text-center font-mono font-semibold text-base bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface focus:outline-none ${
                  error
                    ? 'border-error focus:border-error'
                    : 'border-light-outline dark:border-dark-outline focus:border-light-primary'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={18} />
              </button>
            </div>
            {error && <p className="text-xs font-label font-semibold text-error">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-light-secondary hover:opacity-95 text-light-on-secondary font-headline font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-opacity"
          >
            <Icon name="lock_open" size={18} />
            <span>{dict.unlockAdminBtn}</span>
          </button>

          <p className="text-[11px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container-low dark:bg-dark-surface-container-low px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant">
            Demo Password: <strong>{settings.adminPassword || 'jugnoo123'}</strong>
          </p>
        </form>
      </div>
    </div>
  );
}
