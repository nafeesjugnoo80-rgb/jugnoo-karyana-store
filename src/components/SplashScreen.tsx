import { I18N } from '../data/seedData';
import { useStore } from '../store/StoreContext';
import { BrandLogo } from './BrandLogo';

export function SplashScreen() {
  const { settings, lang } = useStore();
  const dict = I18N[lang];

  return (
    <div className="fixed inset-0 z-50 bg-light-primary dark:bg-dark-surface flex flex-col items-center justify-center p-6 text-center transition-opacity duration-300">
      <div className="relative flex items-center justify-center">
        <span className="absolute w-32 h-32 rounded-full bg-light-secondary/30 blur-2xl animate-pulse" />
        <BrandLogo
          customLogo={settings.storeLogo}
          variant="cart"
          size="lg"
          className="relative ring-4 ring-light-secondary/60 shadow-2xl"
        />
      </div>
      <h1 className="mt-5 font-headline font-bold text-2xl sm:text-3xl text-white tracking-tight">
        {settings.storeName}
      </h1>
      <p className="mt-1.5 text-sm text-light-secondary-container font-body">
        {dict.splashSub}
      </p>
      <div className="mt-6 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-light-secondary animate-bounce" />
        <span className="w-2 h-2 rounded-full bg-white/80 animate-bounce [animation-delay:120ms]" />
        <span className="w-2 h-2 rounded-full bg-light-secondary animate-bounce [animation-delay:240ms]" />
      </div>
    </div>
  );
}
