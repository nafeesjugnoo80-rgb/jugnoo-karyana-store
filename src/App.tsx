import { useCallback, useEffect, useState } from 'react';
import { AdminDashboardShell } from './components/admin/AdminDashboardShell';
import { AdminPinGate } from './components/admin/AdminPinGate';
import { BrandLogo } from './components/BrandLogo';
import { CustomerAppShell } from './components/CustomerAppShell';
import { Icon } from './components/Icon';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { SplashScreen } from './components/SplashScreen';
import { ToastContainer } from './components/ToastContainer';
import { I18N } from './data/seedData';
import { StoreProvider, useStore } from './store/StoreContext';
import type { AppRoute } from './types';

function readRouteFromLocation(): AppRoute {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.startsWith('/admin') || hash.startsWith('#/admin') || hash === '#admin') {
    return 'admin';
  }
  return 'customer';
}

function JugnooWorkspace() {
  const { lang, darkMode, toggleDarkMode, settings, isAdminAuthenticated, logoutAdmin } =
    useStore();
  const dict = I18N[lang];
  const [route, setRoute] = useState<AppRoute>(readRouteFromLocation);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const targetPath = nextRoute === 'admin' ? '/admin' : '/customer';
    try {
      window.history.pushState({}, '', targetPath);
    } catch {
      window.location.hash = `#${targetPath}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const syncRoute = () => setRoute(readRouteFromLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  // DEDICATED ADMIN EXPERIENCE (/admin)
  if (route === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <>
          <AdminPinGate onBackToStore={() => navigate('customer')} />
          <ToastContainer />
        </>
      );
    }

    return (
      <div className="min-h-screen flex flex-col bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface">
        <header className="sticky top-0 z-40 h-14 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-3 sm:px-5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandLogo customLogo={settings.storeLogo} variant="basket" size="sm" />
            <div className="min-w-0 text-start">
              <p className="font-headline font-bold text-sm text-light-on-surface dark:text-dark-on-surface truncate leading-tight">
                {settings.storeName}
              </p>
              <span className="inline-block text-[10px] font-label font-bold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                {dict.ownerPanelTag}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-8 h-8 rounded-full border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary"
              aria-label="Toggle dark mode"
            >
              <Icon name={darkMode ? 'light_mode' : 'dark_mode'} size={17} />
            </button>
            <button
              type="button"
              onClick={() => navigate('customer')}
              className="hidden sm:inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-xs font-label font-semibold hover:border-light-primary"
            >
              <Icon name="storefront" size={15} />
              <span>{dict.openCustomerStore}</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-error/40 text-error text-xs font-label font-semibold hover:bg-error/10"
              aria-label={dict.lockAdmin}
            >
              <Icon name="lock" size={15} />
              <span className="hidden md:inline">{dict.lockAdmin}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col">
          <AdminDashboardShell onOpenCustomerStore={() => navigate('customer')} />
        </main>
        <ToastContainer />
      </div>
    );
  }

  // DEDICATED CUSTOMER EXPERIENCE (/ or /customer) — Zero Admin Controls
  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface">
      <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col bg-light-surface dark:bg-dark-surface shadow-xs min-h-screen">
        <div className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-3 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary shrink-0" />
            <span className="text-[11px] font-label font-semibold text-light-on-surface-variant truncate">
              {settings.storeName}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-7 h-7 rounded-full border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary"
              aria-label="Toggle dark mode"
            >
              <Icon name={darkMode ? 'light_mode' : 'dark_mode'} size={15} />
            </button>
          </div>
        </div>

        <main className="flex-1 flex flex-col">
          <CustomerAppShell onOpenAdmin={() => navigate('admin')} />
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <JugnooWorkspace />
    </StoreProvider>
  );
}
