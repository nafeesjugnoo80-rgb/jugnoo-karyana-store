export type Language = 'en' | 'ro' | 'ur';
export type AppRoute = 'customer' | 'admin';
export type CustomerScreen = 'home' | 'catalog' | 'detail' | 'cart' | 'orders' | 'account';
export type AdminScreen = 'orders' | 'inventory' | 'sales' | 'settings';
export type OrderStatus =
  | 'Order Placed'
  | 'Accepted'
  | 'Packed'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';
export type PaymentMethod = 'COD' | 'JazzCash' | 'EasyPaisa' | 'Bank Transfer';

export interface ProductVariant {
  label: string;
  price: number;
  mrp?: number;
}

export interface Product {
  id: string;
  name: string;
  nameRo?: string;
  nameUr?: string;
  subtitleUr: string;
  keywords: string;
  category: string;
  subCategory: string;
  basePrice: number;
  unit: string;
  variants: ProductVariant[];
  inStock: boolean;
  discount: number;
  image: string; // Empty string => show clean default category icon
  featured?: boolean;
  description?: string;
}

export interface Category {
  id: string;
  en: string;
  ro: string;
  ur: string;
  shortEn: string;
  shortRo: string;
  shortUr: string;
  icon: string;
  tone: 'primary' | 'secondary';
  subCategories?: string[];
}

export interface CartItem {
  productId: string;
  name: string;
  weight: string;
  price: number;
  mrp?: number;
  qty: number;
  image: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  weight: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  customerId?: string;
  customerName: string;
  phone: string;
  address: string;
  note: string;
  slot: string;
  paymentMethod: PaymentMethod;
  tid: string;
  receipt: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  promoCode?: string;
  promoDiscount?: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  dateLabel: string;
  eta?: string;
  riderName?: string;
  gpsAttached?: boolean;
  channel?: 'app' | 'whatsapp';
}

export interface PromoCode {
  id: string;
  code: string;
  description: string;
  type: 'flat' | 'percent';
  value: number;
  minOrder: number;
  active: boolean;
}

export interface StoreSettings {
  storeName: string;
  storeLogo: string;
  ownerPhone: string;
  minimumOrder: number;
  deliveryFee: number;
  freeThreshold: number;
  jazzcash: string;
  easypaisa: string;
  bank: string;
  acceptingOrders: boolean;
  soundAlert: boolean;
  adminPassword: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface UserProfile {
  customerId: string;
  accountCreated: boolean;
  name: string;
  phone: string;
  address: string;
  area: string;
  gpsAttached?: boolean;
}
