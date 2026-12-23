import { useStore } from '../store/StoreContext';
import { Icon } from './Icon';

export function ToastContainer() {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-xs w-full sm:w-auto">
      {toasts.map((toast) => {
        const tone =
          toast.type === 'error'
            ? 'bg-error text-on-error'
            : toast.type === 'info'
            ? 'bg-jugnoo-charcoal dark:bg-dark-surface-container-high text-white dark:text-dark-on-surface border border-dark-outline-variant'
            : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary';
        const iconName =
          toast.type === 'error' ? 'error' : toast.type === 'info' ? 'info' : 'check_circle';

        return (
          <div
            key={toast.id}
            className={`${tone} px-4 py-2.5 rounded-md shadow-lg text-label-md font-label flex items-center gap-2 pointer-events-auto transition-all`}
          >
            <Icon name={iconName} className="text-[18px] shrink-0" />
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
