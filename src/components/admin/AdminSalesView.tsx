import { useMemo } from 'react';
import { getPaymentLabel, getStatusLabel, I18N } from '../../data/seedData';
import { useStore } from '../../store/StoreContext';
import { Icon } from '../Icon';

export function AdminSalesView() {
  const { orders, lang } = useStore();
  const dict = I18N[lang];

  const metrics = useMemo(() => {
    const valid = orders.filter((o) => o.status !== 'Cancelled');
    const todayOrders = valid.filter((o) => o.dateLabel === 'Today');
    const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
    const totalRevenue = valid.reduce((s, o) => s + o.total, 0);
    const pendingCod = valid
      .filter((o) => o.paymentMethod === 'COD' && o.status !== 'Delivered')
      .reduce((s, o) => s + o.total, 0);

    const byPayment: Record<string, number> = {
      COD: 0,
      JazzCash: 0,
      EasyPaisa: 0,
      'Bank Transfer': 0,
    };
    valid.forEach((o) => {
      byPayment[o.paymentMethod] = (byPayment[o.paymentMethod] || 0) + o.total;
    });

    return {
      todayOrders: todayOrders.length,
      todayRevenue,
      weeklyRevenue: totalRevenue + 34200,
      monthlyRevenue: totalRevenue + 148500,
      pendingCod,
      totalRevenue,
      byPayment,
    };
  }, [orders]);

  return (
    <div className="flex flex-col gap-5 text-start">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-xs">
          <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {dict.todaySales}
          </p>
          <p className="font-mono font-bold text-xl text-light-primary dark:text-dark-primary mt-1">
            Rs. {metrics.todayRevenue.toLocaleString()}
          </p>
          <p className="text-[11px] text-light-on-surface-variant mt-0.5">
            {metrics.todayOrders} orders
          </p>
        </div>
        <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-xs">
          <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {dict.weeklySales}
          </p>
          <p className="font-mono font-bold text-xl text-light-on-surface dark:text-dark-on-surface mt-1">
            Rs. {metrics.weeklyRevenue.toLocaleString()}
          </p>
        </div>
        <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-xs">
          <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {dict.monthlySales}
          </p>
          <p className="font-mono font-bold text-xl text-light-on-surface dark:text-dark-on-surface mt-1">
            Rs. {metrics.monthlyRevenue.toLocaleString()}
          </p>
        </div>
        <div className="bg-light-secondary-container/60 dark:bg-dark-secondary-container/40 rounded-xl border border-light-secondary/40 p-4 shadow-xs">
          <p className="text-xs font-label font-semibold text-light-on-secondary-container dark:text-dark-on-secondary-container">
            {dict.pendingCod}
          </p>
          <p className="font-mono font-bold text-xl text-light-on-secondary-container dark:text-dark-secondary mt-1">
            Rs. {metrics.pendingCod.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Payment Breakdown */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3 shadow-xs">
        <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
          <Icon name="payments" size={19} className="text-light-primary dark:text-dark-primary" />
          <span>{dict.paymentMethod}</span>
        </h2>
        <div className="flex flex-col gap-2.5">
          {(['COD', 'JazzCash', 'EasyPaisa', 'Bank Transfer'] as const).map((method) => {
            const val = metrics.byPayment[method] || 0;
            const pct = metrics.totalRevenue > 0 ? Math.round((val / metrics.totalRevenue) * 100) : 0;
            return (
              <div key={method} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {getPaymentLabel(method, lang)}
                  </span>
                  <span className="font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Rs. {val.toLocaleString()} ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                  <div
                    className="h-full bg-light-primary dark:bg-dark-primary rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Orders Ledger */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-xs">
        <div className="px-4 py-3 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <h2 className="font-headline font-bold text-base text-light-on-surface dark:text-dark-on-surface">
            {dict.incomingOrders}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-low font-label uppercase text-light-on-surface-variant">
              <tr>
                <th className="text-start px-4 py-2">ID</th>
                <th className="text-start px-3 py-2">{dict.fullName.replace(' *', '')}</th>
                <th className="text-start px-3 py-2">{dict.paymentMethod}</th>
                <th className="text-start px-3 py-2">{dict.stockCol}</th>
                <th className="text-end px-4 py-2">{dict.grandTotal}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td className="px-4 py-2.5 font-mono font-bold text-light-primary dark:text-dark-primary">
                    {ord.id}
                  </td>
                  <td className="px-3 py-2.5 font-label text-light-on-surface dark:text-dark-on-surface">
                    {ord.customerName}
                  </td>
                  <td className="px-3 py-2.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {getPaymentLabel(ord.paymentMethod, lang)}
                  </td>
                  <td className="px-3 py-2.5 font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {getStatusLabel(ord.status, lang)}
                  </td>
                  <td className="px-4 py-2.5 text-end font-mono font-bold text-light-on-surface dark:text-dark-on-surface">
                    Rs. {ord.total.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
