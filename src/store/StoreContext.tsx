import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_ORDERS,
  DEFAULT_PRODUCTS,
  DEFAULT_PROMOS,
  DEFAULT_SETTINGS,
  DEFAULT_USER,
} from '../data/seedData';
import type {
  CartItem,
  Language,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  PromoCode,
  StoreSettings,
  ToastMessage,
  UserProfile,
} from '../types';
import { playNewOrderVoiceAlert } from '../utils/alerts';

const STORAGE_KEY = 'jugnoo_karyana_app_v3';
const ADMIN_AUTH_KEY = 'jugnoo_admin_unlocked_v2'; // Persistent in localStorage until explicit logout

interface PersistedState {
  lang: Language;
  darkMode: boolean;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  promos: PromoCode[];
  settings: StoreSettings;
  user: UserProfile;
  appliedPromoCode: string;
}

function normalizePhone(phone: string): string {
  return (phone || '').replace(/\D/g, '').slice(-10);
}

function getInitialState(): PersistedState {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem('jugnoo_karyana_app_v2') ||
      localStorage.getItem('jugnoo_karyana_app_v1');
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState> & {
        settings?: Partial<StoreSettings> & { adminPin?: string };
        user?: Partial<UserProfile> & { isSignedIn?: boolean };
      };
      const validLang: Language =
        parsed.lang === 'ur' || parsed.lang === 'ro' || parsed.lang === 'en' ? parsed.lang : 'en';
      const migratedPassword =
        parsed.settings?.adminPassword || parsed.settings?.adminPin || DEFAULT_SETTINGS.adminPassword;

      return {
        lang: validLang,
        darkMode: Boolean(parsed.darkMode),
        products:
          Array.isArray(parsed.products) && parsed.products.length
            ? parsed.products
            : DEFAULT_PRODUCTS,
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        orders:
          Array.isArray(parsed.orders) && parsed.orders.length ? parsed.orders : DEFAULT_ORDERS,
        promos:
          Array.isArray(parsed.promos) && parsed.promos.length ? parsed.promos : DEFAULT_PROMOS,
        settings: {
          ...DEFAULT_SETTINGS,
          ...(parsed.settings || {}),
          adminPassword: migratedPassword,
        },
        user: {
          ...DEFAULT_USER,
          ...(parsed.user || {}),
          accountCreated: Boolean(
            parsed.user?.accountCreated &&
              parsed.user?.name?.trim() &&
              parsed.user?.phone?.trim() &&
              parsed.user?.address?.trim()
          ),
        },
        appliedPromoCode:
          typeof parsed.appliedPromoCode === 'string' ? parsed.appliedPromoCode : '',
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    lang: 'en',
    darkMode: false,
    products: DEFAULT_PRODUCTS,
    cart: [],
    orders: DEFAULT_ORDERS,
    promos: DEFAULT_PROMOS,
    settings: DEFAULT_SETTINGS,
    user: DEFAULT_USER,
    appliedPromoCode: '',
  };
}

function getInitialAdminAuth(): boolean {
  try {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

function isQuotaExceeded(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const e = error as { name?: string; code?: number };
  return (
    e.name === 'QuotaExceededError' ||
    e.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    e.code === 22 ||
    e.code === 1014
  );
}

export interface PlaceOrderInput {
  customerName: string;
  phone: string;
  address: string;
  note: string;
  slot: string;
  paymentMethod: PaymentMethod;
  tid: string;
  receipt: string;
  gpsAttached?: boolean;
  channel?: 'app' | 'whatsapp';
}

interface StoreContextValue {
  lang: Language;
  isRtl: boolean;
  darkMode: boolean;
  isAdminAuthenticated: boolean;
  products: Product[];
  cart: CartItem[];
  orders: Order[]; // Full list (Admin ONLY)
  myOrders: Order[]; // Strictly filtered private customer orders
  promos: PromoCode[];
  settings: StoreSettings;
  user: UserProfile;
  appliedPromoCode: string;
  newOrderAlert: Order | null;
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotal: number;
  cartDeliveryFee: number;
  cartPromoDiscount: number;
  cartGrandTotal: number;
  activePromo: PromoCode | null;
  setLanguage: (lang: Language) => void;
  toggleDarkMode: () => void;
  verifyAdminPassword: (password: string) => boolean;
  logoutAdmin: () => void;
  triggerVoiceAlert: (orderId?: string) => void;
  completeCustomerSetup: (info: {
    name: string;
    phone: string;
    address: string;
    area?: string;
    gpsAttached?: boolean;
  }) => void;
  updateCart: (productId: string, weight: string, delta: number) => void;
  clearCart: () => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  placeOrder: (input: PlaceOrderInput) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  reorderFromHistory: (orderId: string) => number;
  addProduct: (product: Omit<Product, 'id'>) => boolean;
  updateProduct: (productId: string, patch: Partial<Product>) => boolean;
  deleteProduct: (productId: string) => void;
  updateProductPrice: (productId: string, newPrice: number) => void;
  toggleProductStock: (productId: string) => void;
  updateProductPhoto: (productId: string, image: string) => boolean;
  removeProductPhoto: (productId: string) => void;
  addPromo: (promo: Omit<PromoCode, 'id'>) => void;
  togglePromoActive: (promoId: string) => void;
  deletePromo: (promoId: string) => void;
  updateSettings: (patch: Partial<StoreSettings>) => boolean;
  updateUser: (patch: Partial<UserProfile>) => void;
  dismissOrderAlert: () => void;
  resetDemoData: () => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(getInitialState);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(getInitialAdminAuth);
  const [newOrderAlert, setNewOrderAlert] = useState<Order | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastIdRef = useRef(1);
  const prevOrdersCountRef = useRef<number>(state.orders.length);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const persistToStorage = useCallback(
    (next: PersistedState): boolean => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return true;
      } catch (err) {
        if (isQuotaExceeded(err)) {
          showToast(
            'Browser storage is full! Please upload a smaller image or clear old demo data.',
            'error'
          );
        } else {
          showToast('Unable to save changes to localStorage.', 'error');
        }
        return false;
      }
    },
    [showToast]
  );

  // Persist on state changes safely
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      if (isQuotaExceeded(err)) {
        showToast('Storage quota exceeded! Use a smaller photo.', 'error');
      }
    }
  }, [state, showToast]);

  // Synchronize HTML dir, lang, and dark mode immediately
  useEffect(() => {
    const html = document.documentElement;
    html.dir = state.lang === 'ur' ? 'rtl' : 'ltr';
    html.lang = state.lang === 'ur' ? 'ur' : state.lang === 'ro' ? 'ur-Latn' : 'en';
  }, [state.lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  // Cross-tab live sync (Customer tab <-> Admin tab) + loud voice alert on arrival
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as PersistedState;
          if (
            Array.isArray(parsed.orders) &&
            parsed.orders.length > prevOrdersCountRef.current
          ) {
            const newest = parsed.orders[0];
            if (newest) {
              setNewOrderAlert(newest);
              if (parsed.settings?.soundAlert !== false && isAdminAuthenticated) {
                playNewOrderVoiceAlert(parsed.lang || 'en', newest.id);
              }
            }
          }
          prevOrdersCountRef.current = parsed.orders?.length || 0;
          setState(parsed);
        } catch {
          // Ignore malformed external updates
        }
      }
      if (e.key === ADMIN_AUTH_KEY) {
        setIsAdminAuthenticated(e.newValue === 'true');
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [isAdminAuthenticated]);

  // Keep ref in sync for same-tab updates
  useEffect(() => {
    prevOrdersCountRef.current = state.orders.length;
  }, [state.orders.length]);

  // Strict privacy: current customer ONLY sees their own orders
  const myOrders = useMemo(() => {
    if (!state.user.accountCreated && !state.user.phone) return [];
    const myPhoneNorm = normalizePhone(state.user.phone);
    return state.orders.filter((o) => {
      if (state.user.customerId && o.customerId && o.customerId === state.user.customerId) {
        return true;
      }
      if (myPhoneNorm && normalizePhone(o.phone) === myPhoneNorm) {
        return true;
      }
      return false;
    });
  }, [state.orders, state.user.accountCreated, state.user.customerId, state.user.phone]);

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.qty, 0),
    [state.cart]
  );
  const cartSubtotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [state.cart]
  );
  const cartDeliveryFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= state.settings.freeThreshold ? 0 : state.settings.deliveryFee;
  }, [cartSubtotal, state.settings.deliveryFee, state.settings.freeThreshold]);

  const activePromo = useMemo(() => {
    if (!state.appliedPromoCode) return null;
    const found = state.promos.find(
      (p) => p.code.toUpperCase() === state.appliedPromoCode.toUpperCase() && p.active
    );
    if (!found || cartSubtotal < found.minOrder) return null;
    return found;
  }, [state.appliedPromoCode, state.promos, cartSubtotal]);

  const cartPromoDiscount = useMemo(() => {
    if (!activePromo || cartSubtotal === 0) return 0;
    if (activePromo.type === 'flat') return Math.min(activePromo.value, cartSubtotal);
    return Math.round((cartSubtotal * activePromo.value) / 100);
  }, [activePromo, cartSubtotal]);

  const cartGrandTotal = useMemo(
    () => Math.max(0, cartSubtotal + cartDeliveryFee - cartPromoDiscount),
    [cartSubtotal, cartDeliveryFee, cartPromoDiscount]
  );

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => ({ ...prev, lang }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const verifyAdminPassword = useCallback(
    (password: string): boolean => {
      const target = (state.settings.adminPassword || 'jugnoo123').trim();
      if (password.trim() === target) {
        setIsAdminAuthenticated(true);
        try {
          localStorage.setItem(ADMIN_AUTH_KEY, 'true');
        } catch {
          // Ignore storage errors
        }
        return true;
      }
      return false;
    },
    [state.settings.adminPassword]
  );

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    try {
      localStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // Ignore
    }
    showToast('Admin Panel locked.', 'info');
  }, [showToast]);

  const triggerVoiceAlert = useCallback(
    (orderId?: string) => {
      playNewOrderVoiceAlert(state.lang, orderId);
    },
    [state.lang]
  );

  const completeCustomerSetup = useCallback(
    (info: {
      name: string;
      phone: string;
      address: string;
      area?: string;
      gpsAttached?: boolean;
    }) => {
      setState((prev) => {
        const customerId =
          prev.user.customerId || `cust-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        return {
          ...prev,
          user: {
            ...prev.user,
            customerId,
            accountCreated: true,
            name: info.name.trim(),
            phone: info.phone.trim(),
            address: info.address.trim(),
            area: info.area || prev.user.area,
            gpsAttached: Boolean(info.gpsAttached),
          },
        };
      });
      showToast('Account saved! Welcome to Jugnoo Karyana Store.');
    },
    [showToast]
  );

  const updateCart = useCallback((productId: string, weight: string, delta: number) => {
    setState((prev) => {
      const product = prev.products.find((p) => p.id === productId);
      if (!product) return prev;
      if (delta > 0 && !product.inStock) return prev;

      const variant = product.variants.find((v) => v.label === weight) || product.variants[0];
      const nextCart = [...prev.cart];
      const idx = nextCart.findIndex((c) => c.productId === productId && c.weight === weight);

      if (idx === -1 && delta > 0) {
        nextCart.push({
          productId,
          name: product.name,
          weight,
          price: variant ? variant.price : product.basePrice,
          mrp: variant?.mrp,
          qty: delta,
          image: product.image,
        });
      } else if (idx !== -1) {
        const updatedQty = nextCart[idx].qty + delta;
        if (updatedQty <= 0) {
          nextCart.splice(idx, 1);
        } else {
          nextCart[idx] = { ...nextCart[idx], qty: updatedQty };
        }
      }
      return { ...prev, cart: nextCart };
    });
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const applyPromo = useCallback(
    (code: string) => {
      const trimmed = code.trim().toUpperCase();
      const found = state.promos.find((p) => p.code.toUpperCase() === trimmed && p.active);
      if (!found) {
        showToast(`Invalid or inactive promo code "${trimmed}"`, 'error');
        return false;
      }
      if (cartSubtotal < found.minOrder) {
        showToast(
          `Add Rs. ${(found.minOrder - cartSubtotal).toLocaleString()} more for ${found.code}`,
          'error'
        );
        return false;
      }
      setState((prev) => ({ ...prev, appliedPromoCode: found.code }));
      showToast(`Promo code ${found.code} applied!`);
      return true;
    },
    [state.promos, cartSubtotal, showToast]
  );

  const removePromo = useCallback(() => {
    setState((prev) => ({ ...prev, appliedPromoCode: '' }));
  }, []);

  const placeOrder = useCallback(
    (input: PlaceOrderInput) => {
      if (state.cart.length === 0) {
        showToast('Your cart is empty! Add items first.', 'error');
        return null;
      }
      if (!state.settings.acceptingOrders) {
        showToast('Store is currently paused and not accepting orders.', 'error');
        return null;
      }

      const idNum = Math.floor(4093 + Math.random() * 5000);
      const customerId =
        state.user.customerId || `cust-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const newOrder: Order = {
        id: `#JK-${idNum}`,
        customerId,
        customerName: input.customerName.trim(),
        phone: input.phone.trim(),
        address: input.address.trim(),
        note: input.note.trim(),
        slot: input.slot,
        paymentMethod: input.paymentMethod,
        tid: input.tid.trim(),
        receipt: input.receipt,
        items: state.cart.map((c) => ({
          productId: c.productId,
          name: c.name,
          weight: c.weight,
          price: c.price,
          qty: c.qty,
        })),
        subtotal: cartSubtotal,
        deliveryFee: cartDeliveryFee,
        promoCode: activePromo?.code,
        promoDiscount: cartPromoDiscount,
        total: cartGrandTotal,
        status: 'Order Placed',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        dateLabel: 'Today',
        eta: input.slot.includes('Express') ? '45 mins' : 'Scheduled',
        riderName: 'Assigning rider...',
        gpsAttached: Boolean(input.gpsAttached),
        channel: input.channel || 'app',
      };

      const next: PersistedState = {
        ...state,
        orders: [newOrder, ...state.orders],
        cart: [],
        user: {
          ...state.user,
          customerId,
          accountCreated: true,
          name: input.customerName.trim() || state.user.name,
          phone: input.phone.trim() || state.user.phone,
          address: input.address.trim() || state.user.address,
        },
      };

      if (!persistToStorage(next) && newOrder.receipt) {
        const fallbackOrder = { ...newOrder, receipt: '' };
        const fallbackState = { ...next, orders: [fallbackOrder, ...state.orders] };
        persistToStorage(fallbackState);
        setState(fallbackState);
        setNewOrderAlert(fallbackOrder);
        if (state.settings.soundAlert) {
          playNewOrderVoiceAlert(state.lang, fallbackOrder.id);
        }
        showToast(`Order ${fallbackOrder.id} placed (receipt skipped — storage full).`, 'info');
        return fallbackOrder;
      }

      setState(next);
      setNewOrderAlert(newOrder);
      if (state.settings.soundAlert) {
        playNewOrderVoiceAlert(state.lang, newOrder.id);
      }
      showToast(`Order ${newOrder.id} placed successfully!`);
      return newOrder;
    },
    [
      state,
      cartSubtotal,
      cartDeliveryFee,
      activePromo,
      cartPromoDiscount,
      cartGrandTotal,
      persistToStorage,
      showToast,
    ]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status,
                eta:
                  status === 'Out for Delivery'
                    ? '18 mins'
                    : status === 'Packed'
                    ? '30 mins'
                    : status === 'Accepted'
                    ? '40 mins'
                    : status === 'Delivered'
                    ? 'Delivered'
                    : status === 'Cancelled'
                    ? 'Cancelled'
                    : o.eta,
                riderName:
                  status === 'Out for Delivery' &&
                  (!o.riderName || o.riderName.startsWith('Assign'))
                    ? 'Rider Bilal'
                    : o.riderName,
              }
            : o
        ),
      }));
      showToast(`Order ${orderId} updated to ${status}`);
    },
    [showToast]
  );

  const reorderFromHistory = useCallback(
    (orderId: string) => {
      const ord = myOrders.find((o) => o.id === orderId);
      if (!ord) return 0;
      let added = 0;
      setState((prev) => {
        const nextCart = [...prev.cart];
        ord.items.forEach((item) => {
          const prod = prev.products.find((p) => p.id === item.productId);
          if (!prod || !prod.inStock) return;
          added += item.qty;
          const existingIdx = nextCart.findIndex(
            (c) => c.productId === item.productId && c.weight === item.weight
          );
          const variant = prod.variants.find((v) => v.label === item.weight);
          const price = variant ? variant.price : item.price;
          if (existingIdx !== -1) {
            nextCart[existingIdx] = {
              ...nextCart[existingIdx],
              qty: nextCart[existingIdx].qty + item.qty,
              price,
            };
          } else {
            nextCart.push({
              productId: item.productId,
              name: prod.name,
              weight: item.weight,
              price,
              mrp: variant?.mrp,
              qty: item.qty,
              image: prod.image,
            });
          }
        });
        return { ...prev, cart: nextCart };
      });
      showToast('Items added to Cart!');
      return added;
    },
    [myOrders, showToast]
  );

  const addProduct = useCallback(
    (product: Omit<Product, 'id'>): boolean => {
      const newProd: Product = { ...product, id: `p-${Date.now()}` };
      const next: PersistedState = { ...state, products: [newProd, ...state.products] };
      if (!persistToStorage(next)) return false;
      setState(next);
      showToast(`${product.name} added & synced live!`);
      return true;
    },
    [state, persistToStorage, showToast]
  );

  const updateProduct = useCallback(
    (productId: string, patch: Partial<Product>): boolean => {
      const next: PersistedState = {
        ...state,
        products: state.products.map((p) => (p.id === productId ? { ...p, ...patch } : p)),
      };
      if (!persistToStorage(next)) return false;
      setState(next);
      showToast('Product updated & synced live!');
      return true;
    },
    [state, persistToStorage, showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
        cart: prev.cart.filter((c) => c.productId !== productId),
      }));
      showToast('Product removed.', 'info');
    },
    [showToast]
  );

  const updateProductPrice = useCallback(
    (productId: string, newPrice: number) => {
      const safePrice = Math.max(1, Math.round(newPrice));
      setState((prev) => ({
        ...prev,
        products: prev.products.map((p) => {
          if (p.id !== productId) return p;
          const ratio = p.basePrice > 0 ? safePrice / p.basePrice : 1;
          const updatedVariants = p.variants.map((v) =>
            v.label === p.unit
              ? { ...v, price: safePrice }
              : { ...v, price: Math.max(1, Math.round(v.price * ratio)) }
          );
          return { ...p, basePrice: safePrice, variants: updatedVariants };
        }),
        cart: prev.cart.map((c) => {
          if (c.productId !== productId) return c;
          const prod = prev.products.find((p) => p.id === productId);
          if (!prod) return c;
          if (c.weight === prod.unit) return { ...c, price: safePrice };
          return c;
        }),
      }));
      showToast('Live rate updated & synced!');
    },
    [showToast]
  );

  const toggleProductStock = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, inStock: !p.inStock } : p
      ),
    }));
  }, []);

  const updateProductPhoto = useCallback(
    (productId: string, image: string): boolean => {
      const next: PersistedState = {
        ...state,
        products: state.products.map((p) => (p.id === productId ? { ...p, image } : p)),
        cart: state.cart.map((c) => (c.productId === productId ? { ...c, image } : c)),
      };
      if (!persistToStorage(next)) return false;
      setState(next);
      showToast(image ? 'Product photo uploaded!' : 'Switched to default category icon.');
      return true;
    },
    [state, persistToStorage, showToast]
  );

  const removeProductPhoto = useCallback(
    (productId: string) => {
      updateProductPhoto(productId, '');
    },
    [updateProductPhoto]
  );

  const addPromo = useCallback(
    (promo: Omit<PromoCode, 'id'>) => {
      const newPromo: PromoCode = {
        ...promo,
        id: `pr-${Date.now()}`,
        code: promo.code.toUpperCase().trim(),
      };
      setState((prev) => ({ ...prev, promos: [newPromo, ...prev.promos] }));
      showToast(`Offer ${newPromo.code} created!`);
    },
    [showToast]
  );

  const togglePromoActive = useCallback((promoId: string) => {
    setState((prev) => ({
      ...prev,
      promos: prev.promos.map((p) => (p.id === promoId ? { ...p, active: !p.active } : p)),
    }));
  }, []);

  const deletePromo = useCallback(
    (promoId: string) => {
      setState((prev) => ({
        ...prev,
        promos: prev.promos.filter((p) => p.id !== promoId),
      }));
      showToast('Offer removed', 'info');
    },
    [showToast]
  );

  const updateSettings = useCallback(
    (patch: Partial<StoreSettings>): boolean => {
      const next: PersistedState = { ...state, settings: { ...state.settings, ...patch } };
      if (!persistToStorage(next)) return false;
      setState(next);
      showToast('Store settings saved!');
      return true;
    },
    [state, persistToStorage, showToast]
  );

  const updateUser = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
  }, []);

  const dismissOrderAlert = useCallback(() => {
    setNewOrderAlert(null);
  }, []);

  const resetDemoData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('jugnoo_karyana_app_v2');
      localStorage.removeItem('jugnoo_karyana_app_v1');
    } catch {
      // Ignore
    }
    setState({
      lang: state.lang,
      darkMode: state.darkMode,
      products: DEFAULT_PRODUCTS,
      cart: [],
      orders: DEFAULT_ORDERS,
      promos: DEFAULT_PROMOS,
      settings: DEFAULT_SETTINGS,
      user: DEFAULT_USER,
      appliedPromoCode: '',
    });
    setNewOrderAlert(null);
    showToast('Demo data reset to defaults', 'info');
  }, [state.lang, state.darkMode, showToast]);

  const value: StoreContextValue = {
    lang: state.lang,
    isRtl: state.lang === 'ur',
    darkMode: state.darkMode,
    isAdminAuthenticated,
    products: state.products,
    cart: state.cart,
    orders: state.orders,
    myOrders,
    promos: state.promos,
    settings: state.settings,
    user: state.user,
    appliedPromoCode: state.appliedPromoCode,
    newOrderAlert,
    toasts,
    cartCount,
    cartSubtotal,
    cartDeliveryFee,
    cartPromoDiscount,
    cartGrandTotal,
    activePromo,
    setLanguage,
    toggleDarkMode,
    verifyAdminPassword,
    logoutAdmin,
    triggerVoiceAlert,
    completeCustomerSetup,
    updateCart,
    clearCart,
    applyPromo,
    removePromo,
    placeOrder,
    updateOrderStatus,
    reorderFromHistory,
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
    updateUser,
    dismissOrderAlert,
    resetDemoData,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
