import type {
  Category,
  Language,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  PromoCode,
  StoreSettings,
  UserProfile,
} from '../types';

export const IMAGES = {
  chakkiAata:
    'https://lh3.googleusercontent.com/aida/ALJJyrAJUKf0VNjUlJINLv0lH7WwLmFoFiic6rlbb7vjlqGjPE3s7KErIlalMg0TbV1BNwoKgs2bDzw_WrK8Bo6nvZ5bTxTrhiYy6JvKqHv1uvwmgBMMuu49P3Kpotp9CqlXNw1Gu0RVZiMwjh0Fz8hqKVEyjg-hvbrZ2oKZ_e36L33qASaEq-nujVcGG8aQKaG6Tu1xY5UfDh6IeNNX5H9nj16hVLIAAk2hqE71UfI6dnL3EbH63Q',
  basmatiRice:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZVV4z2AaDn68sbmU4q8egGO8d1jM3zBUO1FrlmtlaI9WPp3unDWzBEalcGWLDbQRRvSQTRjgryZIuuhFeCtXAJxcMHFG66d0oTJlViYAIIrfRmF34nEzL9uJc3utZet_pLp1F_SWlz232_mIVcsCppBWOfJOAEWfn1cqKoDbLO5ezmWCwEShtj8bL4OQwzk66kykm791hpqxrSrDXdAo14DIWe61ZVFH99oi77ST1zdFRI2jZ',
  daalMasoor:
    'https://lh3.googleusercontent.com/aida/ALJJyrDyOGa9ZJC1ZVL3OmrSrHopAjSYv95vSMfNkyqi1ODi5gtegA33pSv28HP2wh2UBcYDxJkN7shl3NDT6oePXJhzG9QFAXCB4FEBWfKN9ZpbolB5S6M5-heYikcGdiTMotJm52OUbpHk46g1CLb7mtfpvw_Lc2PZ2U3O3t6KY_ih1fwWbHxQt9_6Ha2S5DPWtbXmKn2RyDst-A0GgviVl5zar9rpjIDE2640CK3HhqeSzgzxiQ',
  sugarCheeni:
    'https://lh3.googleusercontent.com/aida/ALJJyrAfQab9kVYN2boXR65E8oE4STo0BnFEz2e3XKZ8Tw5hii0Aqc-KSZ1H96OoCqIV41P2rncLmEdyzu6kMyYnR-dIhs2xyqNzrML6Ltek_K5Ta9Gqn6XLlP-NzpfqxnuMrwY1Er2z-YyY5xreQgGAyK6ZB4rfDbqLQhAN9ALxzMBDMdp0s1JJ6y8KNJHbDsGWSl9kUoMLJweU4whcc3Y4gVUqpfTULiWsyYU22SuLXH1ZeTIU1DA2',
  cookingOil:
    'https://lh3.googleusercontent.com/aida/ALJJyrC3oOVNWcVFz7P0vfQUiO4oT8cIuKlX6Ozds4d6umeYgr8ttXU8aPEEcmmv4e90vGawWty9PfjTam3Jnfq0zgasQI537iHmGG4wq-TAvMINFP6wrj2wODKtdvYDCsqtY3ad469FmcKHgnFjRrCgwsS3zVUCXsrRS_t7f2LgE5dIeB5tHf2DwHUNuysBLcs8nWWALn2-38ms3XEfw5wK5BfakJNardBC4nOn6h62w2HBYNvziro',
  tapalTea:
    'https://lh3.googleusercontent.com/aida/ALJJyrDj7Lj-zo2F1OI_-uO0lR_CPwM1VBAHPMbd9iqUwzcoC2J8achdgXSdiB_4nwwYXs8Td1GPSqt-T-SQMfoep9whRxwbGQ1XL8kawK7AjqvL0PohCrmsVBa0GuFfuB2ZEcH_tyXnHQCuNQ1qUGymDQUXOnBY3JChj5VkoC5eO2Htu5BbURXtMy2lzWUvkLDeX8h5iaUDi5oBCciv7co5oZ_ihKS20h6T2zUpTXEnHZH5nSuW',
  ramzanBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrB3z11vG8nTchMagCNqL5IMwdZCSqCzcd7hyME9K2HhIaHSqDOifGBn-3PP9dlGDmyCYuuuNrf3ZEbYVQqDRBdR30ARPtT9wPkCSlvnIH1YhFPi7GraAeSeh6sLQ7Zf7khD3U4UujHkSoa9RWE00a5qIDIq_3vgBd9Ke9jwTZv-aTNnXwAHpxWSdCoJxzhn36DLHq0TbtN6Uw7kewrLkBJ9uFAd0Vc7RPl9j0bWhmawBUR-2ltcUw',
  jazzcashReceipt:
    'https://lh3.googleusercontent.com/aida/ALJJyrBXosszGjLIIn-gNJ5OmlEC9qVhpi5aW3_FLnSdpjdQBKAkc43fSEdF0P9d_h4JwlWCsDkhL1lVasUtJ__iYLVexk7aHOEk7q7r777ZS1nf4lg_Y3x8_t4w0aA3LjmG4-mPX1p2MVAVZkng5nps38APRRT6nokBqr6rNrgcmAv6gle-oM0AwQcQmyciI8TsepoB9qycWXKELjTUhDyiB-wuJ6aCVO4T_V_sB_4QUMZ22AMPhs5SDSBsK64',
};

export const CATEGORIES: Category[] = [
  {
    id: 'Rashan',
    en: 'Rashan (Atta, Chawal, Daal, Cheeni)',
    ro: 'Rashan (Aata, Chawal, Daal, Cheeni)',
    ur: 'راشن (آٹا، چاول، دال، چینی)',
    shortEn: 'Rashan',
    shortRo: 'Rashan',
    shortUr: 'راشن',
    icon: 'rice_bowl',
    tone: 'primary',
    subCategories: ['All', 'Aata & Flour', 'Basmati Rice', 'Daal & Pulses', 'Sugar & Salt'],
  },
  {
    id: 'Oil & Ghee',
    en: 'Cooking Oil & Ghee',
    ro: 'Cooking Oil aur Ghee',
    ur: 'کوکنگ آئل اور گھی',
    shortEn: 'Oil & Ghee',
    shortRo: 'Oil / Ghee',
    shortUr: 'تیل و گھی',
    icon: 'water_drop',
    tone: 'secondary',
    subCategories: ['All', 'Cooking Oil', 'Banaspati Ghee'],
  },
  {
    id: 'Masale',
    en: 'Spices & Masala',
    ro: 'Masalay aur Mirch',
    ur: 'مصالحے اور مرچ',
    shortEn: 'Spices',
    shortRo: 'Masalay',
    shortUr: 'مصالحے',
    icon: 'local_fire_department',
    tone: 'primary',
    subCategories: ['All', 'Recipe Masala', 'Whole Spices'],
  },
  {
    id: 'Beverages',
    en: 'Tea & Beverages',
    ro: 'Chai aur Mashroobat',
    ur: 'چائے اور مشروبات',
    shortEn: 'Tea & Drinks',
    shortRo: 'Chai / Drinks',
    shortUr: 'چائے و مشروب',
    icon: 'emoji_food_beverage',
    tone: 'secondary',
    subCategories: ['All', 'Black Tea', 'Syrups & Drinks'],
  },
  {
    id: 'Dairy',
    en: 'Dairy & Eggs',
    ro: 'Doodh aur Anday',
    ur: 'ڈیری اور انڈے',
    shortEn: 'Dairy & Eggs',
    shortRo: 'Doodh / Anday',
    shortUr: 'ڈیری و انڈے',
    icon: 'egg',
    tone: 'primary',
    subCategories: ['All', 'Fresh Milk', 'Farm Eggs'],
  },
  {
    id: 'Household',
    en: 'Household & Cleaning',
    ro: 'Ghar ki Safai',
    ur: 'گھریلو اور صفائی',
    shortEn: 'Household',
    shortRo: 'Safai',
    shortUr: 'صفائی',
    icon: 'cleaning_services',
    tone: 'secondary',
    subCategories: ['All', 'Laundry', 'Dishwash'],
  },
  {
    id: 'Snacks & Bakery',
    en: 'Snacks & Bakery',
    ro: 'Snacks aur Bakery',
    ur: 'اسنیکس اور بیکری',
    shortEn: 'Snacks',
    shortRo: 'Snacks',
    shortUr: 'اسنیکس',
    icon: 'bakery_dining',
    tone: 'primary',
    subCategories: ['All', 'Biscuits', 'Rusks & Bread'],
  },
  {
    id: 'Personal Care',
    en: 'Personal Care',
    ro: 'Zati Hifazat',
    ur: 'ذاتی نگہداشت',
    shortEn: 'Personal Care',
    shortRo: 'Sabun / Care',
    shortUr: 'ذاتی نگہداشت',
    icon: 'spa',
    tone: 'secondary',
    subCategories: ['All', 'Soap & Bath', 'Hair Care'],
  },
  {
    id: 'Baby Products',
    en: 'Baby Products',
    ro: 'Bachon ka Samaan',
    ur: 'بچوں کی مصنوعات',
    shortEn: 'Baby Care',
    shortRo: 'Bachay',
    shortUr: 'بچوں کا سامان',
    icon: 'child_care',
    tone: 'primary',
    subCategories: ['All', 'Diapers', 'Baby Care'],
  },
];

export function getCategoryIcon(categoryId: string): string {
  return CATEGORIES.find((c) => c.id === categoryId)?.icon || 'shopping_basket';
}

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Chakki Fresh Aata',
    nameRo: 'Chakki Taaza Aata',
    nameUr: 'چکی تازہ آٹا',
    subtitleUr: 'Stone-Milled Whole Wheat • Daily Fresh',
    keywords: 'aata atta wheat flour chakki gandum آٹا',
    category: 'Rashan',
    subCategory: 'Aata & Flour',
    basePrice: 1450,
    unit: '10kg',
    discount: 8,
    inStock: true,
    featured: true,
    image: IMAGES.chakkiAata,
    description: '100% pure whole wheat stone-milled daily for soft, fragrant chapatis with zero maida mixing.',
    variants: [
      { label: '500g', price: 95, mrp: 110 },
      { label: '1kg', price: 165, mrp: 185 },
      { label: '5kg', price: 740, mrp: 790 },
      { label: '10kg', price: 1450, mrp: 1580 },
    ],
  },
  {
    id: 'p2',
    name: 'Super Basmati Rice',
    nameRo: 'Super Basmati Chawal',
    nameUr: 'سپر باسمتی چاول',
    subtitleUr: 'Aged Super Kernel Basmati Chawal',
    keywords: 'chawal rice basmati super kernel چاول',
    category: 'Rashan',
    subCategory: 'Basmati Rice',
    basePrice: 1850,
    unit: '5kg',
    discount: 12,
    inStock: true,
    featured: true,
    image: IMAGES.basmatiRice,
    description: 'Extra-long grain aged Super Kernel Basmati rice ideal for biryani, pulao, and steamed rice.',
    variants: [
      { label: '500g', price: 200, mrp: 220 },
      { label: '1kg', price: 380, mrp: 425 },
      { label: '5kg', price: 1850, mrp: 2100 },
    ],
  },
  {
    id: 'p3',
    name: 'Daal Masoor (Red)',
    nameRo: 'Daal Masoor (Laal)',
    nameUr: 'دال مسور (لال)',
    subtitleUr: 'Machine-Cleaned Red Lentils',
    keywords: 'daal masoor red lentils دال',
    category: 'Rashan',
    subCategory: 'Daal & Pulses',
    basePrice: 340,
    unit: '1kg',
    discount: 0,
    inStock: true,
    image: IMAGES.daalMasoor,
    description: 'Machine-cleaned, quick-cooking red lentils rich in protein and fiber.',
    variants: [
      { label: '250g', price: 95 },
      { label: '500g', price: 175 },
      { label: '1kg', price: 340 },
    ],
  },
  {
    id: 'p4',
    name: 'Cheeni (White Sugar)',
    nameRo: 'Safaid Cheeni',
    nameUr: 'سفید چینی',
    subtitleUr: 'Fine Crystal White Sugar',
    keywords: 'cheeni sugar chini white چینی',
    category: 'Rashan',
    subCategory: 'Sugar & Salt',
    basePrice: 155,
    unit: '1kg',
    discount: 0,
    inStock: true,
    image: IMAGES.sugarCheeni,
    description: 'Refined fine crystal sugar for chai, desserts, and everyday kitchen use.',
    variants: [
      { label: '500g', price: 80 },
      { label: '1kg', price: 155 },
      { label: '5kg', price: 760 },
    ],
  },
  {
    id: 'p5',
    name: 'Dalda Cooking Oil',
    nameRo: 'Dalda Cooking Oil',
    nameUr: 'ڈالڈا کوکنگ آئل',
    subtitleUr: 'Vitamin A & D Enriched Oil',
    keywords: 'oil tail dalda cooking تیل',
    category: 'Oil & Ghee',
    subCategory: 'Cooking Oil',
    basePrice: 2590,
    unit: '5L',
    discount: 5,
    inStock: true,
    featured: true,
    image: IMAGES.cookingOil,
    description: 'Heart-friendly refined cooking oil suitable for frying and traditional Pakistani curries.',
    variants: [
      { label: '1L', price: 545, mrp: 575 },
      { label: '3L', price: 1590, mrp: 1675 },
      { label: '5L', price: 2590, mrp: 2725 },
    ],
  },
  {
    id: 'p6',
    name: 'Habib Banaspati Ghee',
    nameRo: 'Habib Banaspati Ghee',
    nameUr: 'حبیب بناسپتی گھی',
    subtitleUr: 'Pure Vegetable Ghee Pouch',
    keywords: 'ghee habib banaspati گھی',
    category: 'Oil & Ghee',
    subCategory: 'Banaspati Ghee',
    basePrice: 530,
    unit: '1kg',
    discount: 0,
    inStock: true,
    image: IMAGES.cookingOil,
    variants: [
      { label: '500g', price: 270 },
      { label: '1kg', price: 530 },
    ],
  },
  {
    id: 'p7',
    name: 'Shan Biryani Masala',
    nameRo: 'Shan Biryani Masala',
    nameUr: 'شان بریانی مصالحہ',
    subtitleUr: 'Sindhi & Bombay Spice Mix',
    keywords: 'masala spices biryani shan مصالحہ',
    category: 'Masale',
    subCategory: 'Recipe Masala',
    basePrice: 120,
    unit: '100g',
    discount: 0,
    inStock: true,
    image: '',
    variants: [
      { label: '50g', price: 65 },
      { label: '100g', price: 120 },
    ],
  },
  {
    id: 'p8',
    name: 'National Lal Mirch Powder',
    nameRo: 'National Lal Mirch',
    nameUr: 'نیشنل لال مرچ پاؤڈر',
    subtitleUr: 'Pure Red Chili Powder',
    keywords: 'mirch chili spices lal red مرچ',
    category: 'Masale',
    subCategory: 'Whole Spices',
    basePrice: 220,
    unit: '200g',
    discount: 5,
    inStock: true,
    image: '',
    variants: [
      { label: '100g', price: 115, mrp: 120 },
      { label: '200g', price: 220, mrp: 235 },
      { label: '400g', price: 430, mrp: 455 },
    ],
  },
  {
    id: 'p9',
    name: 'Tapal Danedar Tea',
    nameRo: 'Tapal Danedar Chai',
    nameUr: 'ٹپال دانے دار چائے',
    subtitleUr: 'Kadak Leaf Blend Chai Patti',
    keywords: 'chai tea tapal danedar patti چائے',
    category: 'Beverages',
    subCategory: 'Black Tea',
    basePrice: 1420,
    unit: '900g',
    discount: 0,
    inStock: true,
    featured: true,
    image: IMAGES.tapalTea,
    description: 'Rich golden color and authentic aromatic taste perfected for morning and evening chai.',
    variants: [
      { label: '200g', price: 360 },
      { label: '400g', price: 690 },
      { label: '900g', price: 1420 },
    ],
  },
  {
    id: 'p10',
    name: 'Rooh Afza Sharbat',
    nameRo: 'Rooh Afza Sharbat',
    nameUr: 'روح افزا شربت',
    subtitleUr: 'Refreshing Rose & Herbal Drink',
    keywords: 'sharbat rooh afza drink ramzan شربت',
    category: 'Beverages',
    subCategory: 'Syrups & Drinks',
    basePrice: 440,
    unit: '800ml',
    discount: 0,
    inStock: true,
    image: '',
    variants: [{ label: '800ml', price: 440 }],
  },
  {
    id: 'p11',
    name: 'Olpers Full Cream Milk',
    nameRo: 'Olpers Doodh',
    nameUr: 'اولپرز فل کریم دودھ',
    subtitleUr: 'UHT Pure Dairy Milk Carton',
    keywords: 'doodh milk dairy olpers دودھ',
    category: 'Dairy',
    subCategory: 'Fresh Milk',
    basePrice: 310,
    unit: '1L',
    discount: 0,
    inStock: true,
    image: '',
    variants: [
      { label: '250ml', price: 90 },
      { label: '1L', price: 310 },
    ],
  },
  {
    id: 'p12',
    name: 'Farm Fresh Eggs',
    nameRo: 'Taaza Farm Anday',
    nameUr: 'تازہ فارم انڈے',
    subtitleUr: 'Desi & Farm Brown Eggs',
    keywords: 'anday eggs dairy dozen انڈے',
    category: 'Dairy',
    subCategory: 'Farm Eggs',
    basePrice: 340,
    unit: '12 pcs',
    discount: 0,
    inStock: true,
    image: '',
    variants: [
      { label: '6 pcs', price: 175 },
      { label: '12 pcs', price: 340 },
    ],
  },
  {
    id: 'p14',
    name: 'Surf Excel Washing Powder',
    nameRo: 'Surf Excel Powder',
    nameUr: 'سرف ایکسل واشنگ پاؤڈر',
    subtitleUr: 'Quick Wash Detergent',
    keywords: 'surf washing detergent cleaning safai سرف',
    category: 'Household',
    subCategory: 'Laundry',
    basePrice: 490,
    unit: '1kg',
    discount: 7,
    inStock: true,
    image: '',
    variants: [
      { label: '500g', price: 255, mrp: 275 },
      { label: '1kg', price: 490, mrp: 525 },
      { label: '2kg', price: 950, mrp: 1020 },
    ],
  },
  {
    id: 'p15',
    name: 'Lemon Max Dishwash Bar',
    nameRo: 'Lemon Max Bartan Sabun',
    nameUr: 'لیمن میکس برتن صابن',
    subtitleUr: 'Grease Cutting Bartan Soap',
    keywords: 'bartan soap dishwash lemon max صابن',
    category: 'Household',
    subCategory: 'Dishwash',
    basePrice: 110,
    unit: '250g',
    discount: 0,
    inStock: true,
    image: '',
    variants: [{ label: '250g', price: 110 }],
  },
];

// Demo orders visible ONLY inside the Store Owner Admin Panel (customers never see others' orders)
export const DEFAULT_ORDERS: Order[] = [
  {
    id: '#JK-4092',
    customerId: 'demo-cust-tariq',
    customerName: 'Tariq Mahmood',
    phone: '0321-4589210',
    address: 'House 14-B, Street 6, Gulshan-e-Iqbal Block 4, Karachi (Near Al-Madina Bakery)',
    note: 'Fresh eggs dena, ring bell twice.',
    slot: 'Express • 45m',
    paymentMethod: 'JazzCash',
    tid: '89412',
    receipt: IMAGES.jazzcashReceipt,
    items: [
      { productId: 'p1', name: 'Chakki Fresh Aata', weight: '10kg', price: 1450, qty: 1 },
      { productId: 'p9', name: 'Tapal Danedar Tea', weight: '900g', price: 1420, qty: 1 },
    ],
    subtotal: 2870,
    deliveryFee: 0,
    promoCode: 'RAMZAN200',
    promoDiscount: 200,
    total: 2670,
    status: 'Out for Delivery',
    createdAt: '10:45 AM',
    dateLabel: 'Today',
    eta: '18 mins',
    riderName: 'Rider Bilal',
    gpsAttached: true,
    channel: 'app',
  },
  {
    id: '#JK-4091',
    customerId: 'demo-cust-ayesha',
    customerName: 'Ayesha Siddiqui',
    phone: '0300-9214567',
    address: 'Flat 302, Green View Apartments, Bahadurabad, Karachi',
    note: 'Call before arriving',
    slot: 'Scheduled • Evening',
    paymentMethod: 'COD',
    tid: '',
    receipt: '',
    items: [
      { productId: 'p5', name: 'Dalda Cooking Oil', weight: '5L', price: 2590, qty: 1 },
      { productId: 'p2', name: 'Super Basmati Rice', weight: '5kg', price: 1850, qty: 1 },
      { productId: 'p4', name: 'Cheeni (White Sugar)', weight: '1kg', price: 155, qty: 2 },
    ],
    subtotal: 4750,
    deliveryFee: 0,
    total: 4750,
    status: 'Order Placed',
    createdAt: '10:15 AM',
    dateLabel: 'Today',
    gpsAttached: false,
    channel: 'app',
  },
];

export const DEFAULT_PROMOS: PromoCode[] = [
  {
    id: 'pr1',
    code: 'RAMZAN200',
    description: 'Flat Rs. 200 off on orders above Rs. 2,000',
    type: 'flat',
    value: 200,
    minOrder: 2000,
    active: true,
  },
  {
    id: 'pr2',
    code: 'JUGNOO10',
    description: '10% off monthly Mahana Rashan order',
    type: 'percent',
    value: 10,
    minOrder: 500,
    active: true,
  },
];

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'Jugnoo Karyana Store',
  storeLogo: '',
  ownerPhone: '0300-1234567',
  minimumOrder: 500,
  deliveryFee: 120,
  freeThreshold: 2000,
  jazzcash: '0300-1234567 (Jugnoo Karyana)',
  easypaisa: '0345-1234567 (Jugnoo Karyana)',
  bank: 'Meezan Bank • PK42MEZN000281',
  acceptingOrders: true,
  soundAlert: true,
  adminPassword: 'jugnoo123',
};

export const DEFAULT_USER: UserProfile = {
  customerId: '',
  accountCreated: false,
  name: '',
  phone: '',
  address: '',
  area: 'Gulshan-e-Iqbal, Block 4, Karachi',
  gpsAttached: false,
};

export const AREAS = [
  'Gulshan-e-Iqbal, Block 4, Karachi',
  'Bahadurabad, Karachi',
  'PECHS Block 2, Karachi',
  'Gulberg III, Lahore',
  'Model Town, Lahore',
];

export function getProductLabel(product: Product, lang: Language): string {
  if (lang === 'ur' && product.nameUr) return product.nameUr;
  if (lang === 'ro' && product.nameRo) return product.nameRo;
  return product.name;
}

export function getCategoryLabel(cat: Category, lang: Language, short = false): string {
  if (lang === 'ur') return short ? cat.shortUr : cat.ur;
  if (lang === 'ro') return short ? cat.shortRo : cat.ro;
  return short ? cat.shortEn : cat.en;
}

export function getStatusLabel(status: OrderStatus, lang: Language): string {
  return I18N[lang].statuses[status];
}

export function getPaymentLabel(method: PaymentMethod, lang: Language): string {
  return I18N[lang].payments[method];
}

export interface TranslationDict {
  greeting: string;
  splashSub: string;
  promoStrip: (threshold: number) => string;
  heroBadge: string;
  heroTitle: string;
  heroSub: string;
  orderPack: string;
  activeOffersTitle: string;
  applyOffer: string;
  appliedLabel: string;
  shopByCategory: string;
  viewAll: string;
  allGroceries: string;
  dailyEssentials: string;
  todaysRates: string;
  searchPlaceholder: string;
  addToCart: string;
  outOfStock: string;
  inStock: string;
  inStockOnly: string;
  viewCart: string;
  itemsCount: (count: number) => string;
  noSearchResults: string;
  tabHome: string;
  tabCategories: string;
  tabCart: string;
  tabOrders: string;
  tabAccount: string;
  cartTitle: string;
  yourBasket: string;
  emptyCart: string;
  deliveryDetails: string;
  attachGps: string;
  gpsAttached: string;
  fullName: string;
  mobileNumber: string;
  deliveryAddress: string;
  orderNote: string;
  orderNotePlaceholder: string;
  slotLabel: string;
  slotExpress: string;
  slotExpressSub: string;
  slotMorning: string;
  slotMorningSub: string;
  slotEvening: string;
  slotEveningSub: string;
  paymentMethod: string;
  selectPaymentPrompt: string;
  sendToWallet: (method: string) => string;
  tidPlaceholder: string;
  uploadReceipt: string;
  changeReceipt: string;
  removeReceipt: string;
  receiptReady: string;
  callOwnerConfirmPayment: string;
  billSummary: string;
  promoPlaceholder: string;
  applyBtn: string;
  subtotal: string;
  deliveryCharges: string;
  promoDiscount: string;
  grandTotal: string;
  freeDeliveryUnlock: (amount: number) => string;
  freeLabel: string;
  orderViaApp: string;
  orderViaWhatsapp: string;
  orderTracking: string;
  liveStatusSub: string;
  estimatedArrival: string;
  orderProgress: string;
  riderOnWay: string;
  sealedAwaiting: string;
  receivedAtStore: string;
  acceptedAtStore: string;
  deliveringTo: string;
  callRider: string;
  whatsappStore: string;
  historyHeading: string;
  oneTapReorder: string;
  reorder: string;
  noOrdersYet: string;
  noOrdersHint: string;
  privacyNote: string;
  selectWeight: string;
  addBtn: string;
  expressDeliveryInfo: (area: string) => string;
  mahanaEligible: string;
  setupTitle: string;
  setupSub: string;
  setupSaveBtn: string;
  setupPrivacyBadge: string;
  accountTitle: string;
  accountSub: string;
  saveAccountBtn: string;
  tagline: string;
  trustFooter: string;
  ownerPortalLink: string;
  ownerPanelTag: string;
  storeOwnerDashboard: string;
  adminSubtitle: string;
  navLiveOrders: string;
  navInventory: string;
  navSales: string;
  navSettings: string;
  storeStatus: string;
  acceptingOrders: string;
  paused: string;
  soundAlertOn: string;
  soundAlertOff: string;
  testVoiceAlert: string;
  addProduct: string;
  openCustomerStore: string;
  lockAdmin: string;
  incomingOrders: string;
  filterAll: string;
  filterNew: string;
  filterDispatched: string;
  filterDelivered: string;
  callBtn: string;
  whatsappBtn: string;
  openMapsPin: string;
  itemizedBill: string;
  collectCash: string;
  paidLabel: string;
  acceptBtn: string;
  packBtn: string;
  dispatchRider: string;
  markDelivered: string;
  cancelBtn: string;
  reopenOrder: string;
  dismissBtn: string;
  newOrderBanner: string;
  dailyRatesHeading: string;
  todaySales: string;
  weeklySales: string;
  monthlySales: string;
  pendingCod: string;
  addNewProductTitle: string;
  syncsLive: string;
  productName: string;
  categoryLabel: string;
  livePriceLabel: string;
  discountLabel: string;
  unitLabel: string;
  uploadPhoto: string;
  changePhoto: string;
  removePhotoIcon: string;
  defaultIconBadge: string;
  saveProduct: string;
  editBtn: string;
  deleteBtn: string;
  catalogRatesHeading: string;
  productCol: string;
  variantCol: string;
  stockCol: string;
  actionCol: string;
  updateBtn: string;
  restockBtn: string;
  deliveryRulesTitle: string;
  minOrderLabel: string;
  deliveryFeeLabel: string;
  freeThresholdLabel: string;
  storeBrandingTitle: string;
  storeNameLabel: string;
  ownerPhoneLabel: string;
  storeLogoLabel: string;
  uploadLogoBtn: string;
  resetLogoBtn: string;
  jazzcashLabel: string;
  easypaisaLabel: string;
  bankLabel: string;
  ownerPasswordLabel: string;
  saveSettingsBtn: string;
  resetDemoBtn: string;
  activePromosTitle: string;
  createCouponBtn: string;
  saveCouponBtn: string;
  activeLabel: string;
  pausedLabel: string;
  passwordGateTitle: string;
  passwordGateSub: string;
  enterPasswordPlaceholder: string;
  unlockAdminBtn: string;
  invalidPasswordMsg: string;
  backToStore: string;
  statuses: Record<OrderStatus, string>;
  payments: Record<PaymentMethod, string>;
}

export const I18N: Record<Language, TranslationDict> = {
  en: {
    greeting: 'Assalam-o-Alaikum',
    splashSub: 'Fresh Groceries & Mahana Rashan',
    promoStrip: (t) => `Free Delivery on orders above Rs. ${t.toLocaleString()}`,
    heroBadge: 'Mahana Rashan Deal',
    heroTitle: 'Fresh Monthly Ration Packs',
    heroSub: 'Save on daily Aata, Cooking Oil, Basmati Rice & Daal.',
    orderPack: 'Shop Rashan',
    activeOffersTitle: 'Active Discounts & Offers',
    applyOffer: 'Apply',
    appliedLabel: 'Applied',
    shopByCategory: 'Shop by Category',
    viewAll: 'View All',
    allGroceries: 'All Groceries',
    dailyEssentials: 'Daily Essentials',
    todaysRates: "Today's Rates",
    searchPlaceholder: 'Search Aata, Cheeni, Oil, Daal...',
    addToCart: 'Add',
    outOfStock: 'Out of Stock',
    inStock: 'In Stock',
    inStockOnly: 'In Stock Only',
    viewCart: 'View Cart',
    itemsCount: (c) => `${c} ${c === 1 ? 'item' : 'items'}`,
    noSearchResults: 'No items matched your search. Try Aata, Cheeni, Oil, or Daal.',
    tabHome: 'Home',
    tabCategories: 'Categories',
    tabCart: 'Cart',
    tabOrders: 'My Orders',
    tabAccount: 'Account',
    cartTitle: 'Cart & Checkout',
    yourBasket: 'Your Basket',
    emptyCart: 'Your basket is empty. Add Atta, Oil, or Daal from the store!',
    deliveryDetails: 'Delivery Details',
    attachGps: 'Attach GPS Pin',
    gpsAttached: 'GPS Pin Attached',
    fullName: 'Full Name *',
    mobileNumber: 'Phone Number *',
    deliveryAddress: 'Complete Delivery Address *',
    orderNote: 'Delivery Note (Optional)',
    orderNotePlaceholder: 'e.g., Call before arriving, fresh eggs',
    slotLabel: 'Delivery Slot',
    slotExpress: 'Express',
    slotExpressSub: '45–60 mins',
    slotMorning: 'Morning',
    slotMorningSub: '9 AM – 12 PM',
    slotEvening: 'Evening',
    slotEveningSub: '5 PM – 8 PM',
    paymentMethod: 'Payment Method *',
    selectPaymentPrompt: 'Please choose how you want to pay before placing your order.',
    sendToWallet: (m) => `Send payment to Store ${m}`,
    tidPlaceholder: 'Enter Transaction ID (TID)',
    uploadReceipt: 'Upload Payment Screenshot',
    changeReceipt: 'Change Screenshot',
    removeReceipt: 'Remove',
    receiptReady: 'Screenshot ready for verification',
    callOwnerConfirmPayment: 'Call Owner to Confirm Payment',
    billSummary: 'Bill Summary',
    promoPlaceholder: 'Promo code (e.g. RAMZAN200)',
    applyBtn: 'Apply',
    subtotal: 'Subtotal',
    deliveryCharges: 'Delivery Fee',
    promoDiscount: 'Store / Promo Discount',
    grandTotal: 'Grand Total',
    freeDeliveryUnlock: (a) => `Add Rs. ${a.toLocaleString()} more for FREE delivery!`,
    freeLabel: 'Free',
    orderViaApp: 'Order via App',
    orderViaWhatsapp: 'Order via WhatsApp',
    orderTracking: 'My Orders & Tracking',
    liveStatusSub: 'Private live order status from store',
    estimatedArrival: 'Estimated Arrival',
    orderProgress: 'Order Progress',
    riderOnWay: 'Rider is on the way',
    sealedAwaiting: 'Sealed & awaiting rider',
    receivedAtStore: 'Received at store',
    acceptedAtStore: 'Confirmed by store owner',
    deliveringTo: 'Delivering to',
    callRider: 'Call Store',
    whatsappStore: 'WhatsApp Store',
    historyHeading: 'My Previous Orders',
    oneTapReorder: '1-Tap Re-order',
    reorder: 'Re-order',
    noOrdersYet: 'You have not placed any orders yet.',
    noOrdersHint: 'Add items from the Home Screen and tap Order via App to track them here.',
    privacyNote: 'Private view: You only see your own orders.',
    selectWeight: 'Select Weight / Pack Size',
    addBtn: 'Add to Cart',
    expressDeliveryInfo: (a) => `Express 45–60 min delivery in ${a}`,
    mahanaEligible: 'Eligible for Mahana Rashan quick re-order',
    setupTitle: 'Quick First-Time Setup',
    setupSub: 'Save your delivery details once — no OTP, no passwords, opens straight to the store next time.',
    setupSaveBtn: 'Save & Start Shopping',
    setupPrivacyBadge: 'Your info stays private & only visible to the store owner when you order.',
    accountTitle: 'My Delivery Account',
    accountSub: 'Update your saved name, phone number, or home address anytime.',
    saveAccountBtn: 'Save Changes',
    tagline: 'Fresh groceries & Mahana Rashan delivered fast to your doorstep.',
    trustFooter: 'COD • JazzCash • EasyPaisa • Bank Transfer',
    ownerPortalLink: 'Store Owner Portal (/admin)',
    ownerPanelTag: 'Owner Panel',
    storeOwnerDashboard: 'Store Owner Dashboard',
    adminSubtitle: 'Private order alerts, daily rates, product photos, discounts & store settings.',
    navLiveOrders: 'Live Orders',
    navInventory: 'Products & Photos',
    navSales: 'Sales Summary',
    navSettings: 'Store Settings',
    storeStatus: 'Store Status',
    acceptingOrders: 'Open',
    paused: 'Paused',
    soundAlertOn: 'Voice Alert: ON',
    soundAlertOff: 'Voice Alert: OFF',
    testVoiceAlert: 'Test Voice Alert',
    addProduct: 'Add Product',
    openCustomerStore: 'Customer Store',
    lockAdmin: 'Logout / Lock',
    incomingOrders: 'Incoming Orders',
    filterAll: 'All',
    filterNew: 'New',
    filterDispatched: 'Dispatched',
    filterDelivered: 'Delivered',
    callBtn: 'Call',
    whatsappBtn: 'WhatsApp',
    openMapsPin: 'Open Maps Pin',
    itemizedBill: 'Itemized Order',
    collectCash: 'Collect Cash (COD)',
    paidLabel: 'Online Payment',
    acceptBtn: 'Accept',
    packBtn: 'Pack',
    dispatchRider: 'Dispatch',
    markDelivered: 'Deliver',
    cancelBtn: 'Cancel',
    reopenOrder: 'Reopen',
    dismissBtn: 'Dismiss',
    newOrderBanner: 'New Order Received! (Naya Order Aaya Hai)',
    dailyRatesHeading: 'Quick Daily Rates (Aata, Cheeni, Oil)',
    todaySales: "Today's Sales",
    weeklySales: 'Weekly Sales',
    monthlySales: 'Monthly Sales',
    pendingCod: 'Pending COD Cash',
    addNewProductTitle: 'Add New Product',
    syncsLive: 'Syncs live to Customer App',
    productName: 'Product Name *',
    categoryLabel: 'Category *',
    livePriceLabel: 'Price (Rs.) *',
    discountLabel: 'Discount %',
    unitLabel: 'Weight / Unit',
    uploadPhoto: 'Upload Photo',
    changePhoto: 'Change Photo',
    removePhotoIcon: 'Use Default Icon',
    defaultIconBadge: 'Default Icon',
    saveProduct: '+ Save Product',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    catalogRatesHeading: 'Products, Prices & Photo Controls',
    productCol: 'Product',
    variantCol: 'Size',
    stockCol: 'Stock',
    actionCol: 'Action',
    updateBtn: 'Save',
    restockBtn: 'Mark In Stock',
    deliveryRulesTitle: 'Delivery Fee & Free Delivery Rules',
    minOrderLabel: 'Minimum Order (Rs.)',
    deliveryFeeLabel: 'Delivery Fee (Rs.)',
    freeThresholdLabel: 'Free Delivery Above (Rs.)',
    storeBrandingTitle: 'Store Logo, Payment Numbers & Password',
    storeNameLabel: 'Store Name',
    ownerPhoneLabel: 'Owner Call / WhatsApp Phone',
    storeLogoLabel: 'Store Logo',
    uploadLogoBtn: 'Upload Logo',
    resetLogoBtn: 'Reset Default',
    jazzcashLabel: 'JazzCash Account',
    easypaisaLabel: 'EasyPaisa Account',
    bankLabel: 'Bank Transfer Details',
    ownerPasswordLabel: 'Admin Panel Password',
    saveSettingsBtn: 'Save Store Settings',
    resetDemoBtn: 'Reset Demo Data',
    activePromosTitle: 'Active Discounts & Promo Codes',
    createCouponBtn: '+ New Offer',
    saveCouponBtn: 'Save Offer',
    activeLabel: 'Active',
    pausedLabel: 'Paused',
    passwordGateTitle: 'Store Owner Password',
    passwordGateSub: 'Enter your Admin password once to stay signed in on this device.',
    enterPasswordPlaceholder: 'Enter admin password',
    unlockAdminBtn: 'Unlock Admin Panel',
    invalidPasswordMsg: 'Incorrect password. Please try again.',
    backToStore: 'Back to Customer App',
    statuses: {
      'Order Placed': 'Order Placed',
      Accepted: 'Accepted',
      Packed: 'Packed',
      'Out for Delivery': 'Out for Delivery',
      Delivered: 'Delivered',
      Cancelled: 'Cancelled',
    },
    payments: {
      COD: 'Cash (COD)',
      JazzCash: 'JazzCash',
      EasyPaisa: 'EasyPaisa',
      'Bank Transfer': 'Bank Transfer',
    },
  },
  ro: {
    greeting: 'Assalam-o-Alaikum',
    splashSub: 'Taaza Karyana aur Mahana Rashan',
    promoStrip: (t) => `Rs. ${t.toLocaleString()} se oopar Free Delivery`,
    heroBadge: 'Mahana Rashan Deal',
    heroTitle: 'Taaza Mahana Rashan Packs',
    heroSub: 'Rozana Aata, Oil, Chawal aur Daal par khaas bachat.',
    orderPack: 'Rashan Dekhain',
    activeOffersTitle: 'Chaltay Discounts aur Offers',
    applyOffer: 'Lagayein',
    appliedLabel: 'Lag Gaya',
    shopByCategory: 'Categories Dekhain',
    viewAll: 'Sab Dekhain',
    allGroceries: 'Tamam Samaan',
    dailyEssentials: 'Rozana Zaroorat',
    todaysRates: 'Aaj ke Rates',
    searchPlaceholder: 'Aata, Cheeni, Oil ya Daal talash karein...',
    addToCart: 'Dalein',
    outOfStock: 'Maal Khatam',
    inStock: 'Dastiyab',
    inStockOnly: 'Sirf Dastiyab',
    viewCart: 'Cart Dekhain',
    itemsCount: (c) => `${c} ${c === 1 ? 'cheez' : 'cheezain'}`,
    noSearchResults: 'Koi samaan nahi mila. Aata, Cheeni, Oil ya Daal likhein.',
    tabHome: 'Home',
    tabCategories: 'Categories',
    tabCart: 'Cart',
    tabOrders: 'Mere Orders',
    tabAccount: 'Account',
    cartTitle: 'Cart aur Checkout',
    yourBasket: 'Aap ki Tokri',
    emptyCart: 'Tokri khali hai. Dukaan se Aata, Oil ya Daal dalein!',
    deliveryDetails: 'Delivery ki Tafseel',
    attachGps: 'GPS Pin Lagayein',
    gpsAttached: 'GPS Pin Lag Gaya',
    fullName: 'Mukammal Naam *',
    mobileNumber: 'Phone Number *',
    deliveryAddress: 'Ghar ka Mukammal Pata *',
    orderNote: 'Koi Hidayat (Optional)',
    orderNotePlaceholder: 'maslan: Aanay se pehle call karein',
    slotLabel: 'Delivery ka Waqt',
    slotExpress: 'Express',
    slotExpressSub: '45–60 min',
    slotMorning: 'Subah',
    slotMorningSub: '9 AM – 12 PM',
    slotEvening: 'Shaam',
    slotEveningSub: '5 PM – 8 PM',
    paymentMethod: 'Adaigi ka Tareeqa *',
    selectPaymentPrompt: 'Order se pehle adaigi ka tareeqa zaroor chunein.',
    sendToWallet: (m) => `Dukaan ke ${m} par bhejein`,
    tidPlaceholder: 'Transaction ID (TID) likhein',
    uploadReceipt: 'Payment Screenshot Upload Karein',
    changeReceipt: 'Screenshot Badlein',
    removeReceipt: 'Hata dein',
    receiptReady: 'Screenshot tasdeeq ke liye tayyar hai',
    callOwnerConfirmPayment: 'Payment Tasdeeq ke liye Call Karein',
    billSummary: 'Bill ki Tafseel',
    promoPlaceholder: 'Promo code (e.g. RAMZAN200)',
    applyBtn: 'Lagayein',
    subtotal: 'Samaan ka Total',
    deliveryCharges: 'Delivery Fee',
    promoDiscount: 'Discount / Bachat',
    grandTotal: 'Kul Raqam',
    freeDeliveryUnlock: (a) => `Free delivery ke liye Rs. ${a.toLocaleString()} ka aur samaan dalein!`,
    freeLabel: 'Muft',
    orderViaApp: 'Order via App',
    orderViaWhatsapp: 'Order via WhatsApp',
    orderTracking: 'Mere Orders aur Tracking',
    liveStatusSub: 'Sirf aap ke orders ka live status',
    estimatedArrival: 'Pahunchnay ka Waqt',
    orderProgress: 'Order ka Safar',
    riderOnWay: 'Rider raastay mein hai',
    sealedAwaiting: 'Pack ho chuka hai',
    receivedAtStore: 'Dukaan par mil gaya',
    acceptedAtStore: 'Dukaandar ne qabool kar liya',
    deliveringTo: 'Pata',
    callRider: 'Dukaan ko Call',
    whatsappStore: 'WhatsApp Dukaan',
    historyHeading: 'Mere Pichlay Orders',
    oneTapReorder: '1-Tap Dobara Order',
    reorder: 'Dobara Order',
    noOrdersYet: 'Aap ne abhi tak koi order nahi diya.',
    noOrdersHint: 'Home se samaan dalein aur Order via App dabayein.',
    privacyNote: 'Mehfooz view: Sirf aap ke apnay orders nazar aatay hain.',
    selectWeight: 'Wazan / Pack Size Chunein',
    addBtn: 'Cart mein dalein',
    expressDeliveryInfo: (a) => `${a} mein 45–60 min express delivery`,
    mahanaEligible: 'Mahana Rashan fori dobara order ke liye dastiyab',
    setupTitle: 'Pehli Dafa Account Setup',
    setupSub: 'Apna naam, number aur pata aik dafa save karein — koi OTP nahi, agli dafa seedha dukaan khulay gi.',
    setupSaveBtn: 'Save Karein aur Shuru Karein',
    setupPrivacyBadge: 'Aap ki maloomat mehfooz hai aur sirf order par dukaandar ko nazar aati hai.',
    accountTitle: 'Mera Delivery Account',
    accountSub: 'Apna naam, phone number ya ghar ka pata kabhi bhi tabdeel karein.',
    saveAccountBtn: 'Save Karein',
    tagline: 'Taaza karyana aur Mahana Rashan foran aap ke darwazay par.',
    trustFooter: 'COD • JazzCash • EasyPaisa • Bank Transfer',
    ownerPortalLink: 'Dukaandar Panel (/admin)',
    ownerPanelTag: 'Dukaandar Panel',
    storeOwnerDashboard: 'Dukaandar Dashboard',
    adminSubtitle: 'Live order alert, rozana rates, photo controls, discounts aur settings.',
    navLiveOrders: 'Live Orders',
    navInventory: 'Maal aur Photos',
    navSales: 'Faroakht Hisaab',
    navSettings: 'Store Settings',
    storeStatus: 'Dukaan Haalat',
    acceptingOrders: 'Khuli Hai',
    paused: 'Band Hai',
    soundAlertOn: 'Awaaz Alert: ON',
    soundAlertOff: 'Awaaz Alert: OFF',
    testVoiceAlert: 'Awaaz Test Karein',
    addProduct: 'Nayi Cheez',
    openCustomerStore: 'Customer Dukaan',
    lockAdmin: 'Logout / Lock',
    incomingOrders: 'Aanay walay Orders',
    filterAll: 'Sab',
    filterNew: 'Naye',
    filterDispatched: 'Rawaana',
    filterDelivered: 'Pohanch Gaye',
    callBtn: 'Call',
    whatsappBtn: 'WhatsApp',
    openMapsPin: 'Maps Pin Kholain',
    itemizedBill: 'Samaan ki List',
    collectCash: 'Naqad Wasool (COD)',
    paidLabel: 'Online Adaigi',
    acceptBtn: 'Qabool',
    packBtn: 'Pack',
    dispatchRider: 'Rawaana',
    markDelivered: 'Pohanch Gaya',
    cancelBtn: 'Mansookh',
    reopenOrder: 'Dobara Kholain',
    dismissBtn: 'Hata dein',
    newOrderBanner: 'Naya Order Aaya Hai! (New Order Received)',
    dailyRatesHeading: 'Rozana Rates (Aata, Cheeni, Oil)',
    todaySales: 'Aaj ki Faroakh',
    weeklySales: 'Haftawar Faroakh',
    monthlySales: 'Mahana Faroakh',
    pendingCod: 'Baqi COD Raqam',
    addNewProductTitle: 'Nayi Cheez Shamil Karein',
    syncsLive: 'Customer App par foran update hota hai',
    productName: 'Cheez ka Naam *',
    categoryLabel: 'Category *',
    livePriceLabel: 'Qeemat (Rs.) *',
    discountLabel: 'Discount %',
    unitLabel: 'Wazan / Unit',
    uploadPhoto: 'Photo Upload',
    changePhoto: 'Photo Badlein',
    removePhotoIcon: 'Default Icon Rakhein',
    defaultIconBadge: 'Default Icon',
    saveProduct: '+ Save Karein',
    editBtn: 'Edit',
    deleteBtn: 'Hata dein',
    catalogRatesHeading: 'Samaan, Qeematain aur Photos',
    productCol: 'Cheez',
    variantCol: 'Size',
    stockCol: 'Stock',
    actionCol: 'Action',
    updateBtn: 'Save',
    restockBtn: 'Stock Mein Layein',
    deliveryRulesTitle: 'Delivery Fee aur Free Delivery Hadd',
    minOrderLabel: 'Kam az Kam Order (Rs.)',
    deliveryFeeLabel: 'Delivery Fee (Rs.)',
    freeThresholdLabel: 'Free Delivery Is Se Oopar (Rs.)',
    storeBrandingTitle: 'Logo, Payment Numbers aur Password',
    storeNameLabel: 'Dukaan ka Naam',
    ownerPhoneLabel: 'Dukaandar Call / WhatsApp Number',
    storeLogoLabel: 'Dukaan ka Logo',
    uploadLogoBtn: 'Logo Upload',
    resetLogoBtn: 'Purana Logo',
    jazzcashLabel: 'JazzCash Number',
    easypaisaLabel: 'EasyPaisa Number',
    bankLabel: 'Bank Transfer Tafseel',
    ownerPasswordLabel: 'Admin Panel Password',
    saveSettingsBtn: 'Settings Save Karein',
    resetDemoBtn: 'Demo Data Reset',
    activePromosTitle: 'Chaltay Offers aur Promo Codes',
    createCouponBtn: '+ Naya Offer',
    saveCouponBtn: 'Offer Save Karein',
    activeLabel: 'Chalu',
    pausedLabel: 'Band',
    passwordGateTitle: 'Dukaandar Password',
    passwordGateSub: 'Aik dafa password dalein, is device par khula rahay ga.',
    enterPasswordPlaceholder: 'Admin password likhein',
    unlockAdminBtn: 'Admin Panel Kholain',
    invalidPasswordMsg: 'Galat password hai. Dobara koshish karein.',
    backToStore: 'Customer App par Wapas',
    statuses: {
      'Order Placed': 'Order Mil Gaya',
      Accepted: 'Qabool Ho Gaya',
      Packed: 'Pack Ho Gaya',
      'Out for Delivery': 'Raastay Mein',
      Delivered: 'Pohanch Gaya',
      Cancelled: 'Mansookh',
    },
    payments: {
      COD: 'Naqad (COD)',
      JazzCash: 'JazzCash',
      EasyPaisa: 'EasyPaisa',
      'Bank Transfer': 'Bank Transfer',
    },
  },
  ur: {
    greeting: 'السلام علیکم',
    splashSub: 'تازہ کریانہ اور ماہانہ راشن',
    promoStrip: (t) => `Rs. ${t.toLocaleString()} سے اوپر مفت ڈیلیوری`,
    heroBadge: 'ماہانہ راشن آفر',
    heroTitle: 'تازہ ماہانہ راشن پیک',
    heroSub: 'روزمرہ آٹا، کوکنگ آئل، چاول اور دال پر بچت۔',
    orderPack: 'راشن دیکھیں',
    activeOffersTitle: 'موجودہ ڈسکاؤنٹ اور آفرز',
    applyOffer: 'لگائیں',
    appliedLabel: 'لگ گیا',
    shopByCategory: 'کیٹیگریز دیکھیں',
    viewAll: 'سب دیکھیں',
    allGroceries: 'تمام سامان',
    dailyEssentials: 'روزمرہ اشیاء',
    todaysRates: 'آج کے نرخ',
    searchPlaceholder: 'آٹا، چینی، تیل یا دال تلاش کریں...',
    addToCart: 'ڈالیں',
    outOfStock: 'ختم ہو چکا',
    inStock: 'دستیاب',
    inStockOnly: 'صرف دستیاب',
    viewCart: 'کارٹ دیکھیں',
    itemsCount: (c) => `${c} اشیاء`,
    noSearchResults: 'کوئی سامان نہیں ملا۔ آٹا، چینی، تیل یا دال تلاش کریں۔',
    tabHome: 'ہوم',
    tabCategories: 'اقسام',
    tabCart: 'کارٹ',
    tabOrders: 'میرے آرڈرز',
    tabAccount: 'اکاؤنٹ',
    cartTitle: 'کارٹ اور چیک آؤٹ',
    yourBasket: 'آپ کی ٹوکری',
    emptyCart: 'آپ کی ٹوکری خالی ہے۔ دکان سے آٹا، تیل یا دال شامل کریں!',
    deliveryDetails: 'ڈیلیوری کی تفصیلات',
    attachGps: 'GPS پن لگائیں',
    gpsAttached: 'GPS پن منسلک ہے',
    fullName: 'مکمل نام *',
    mobileNumber: 'فون نمبر *',
    deliveryAddress: 'مکمل پتہ *',
    orderNote: 'اضافی ہدایت (اختیاری)',
    orderNotePlaceholder: 'مثلاً: آنے سے پہلے کال کریں',
    slotLabel: 'ڈیلیوری کا وقت',
    slotExpress: 'ایکسپریس',
    slotExpressSub: '45 تا 60 منٹ',
    slotMorning: 'صبح',
    slotMorningSub: '9 تا 12 بجے',
    slotEvening: 'شام',
    slotEveningSub: '5 تا 8 بجے',
    paymentMethod: 'ادائیگی کا طریقہ *',
    selectPaymentPrompt: 'آرڈر کرنے سے پہلے ادائیگی کا طریقہ منتخب کریں۔',
    sendToWallet: (m) => `دکان کے ${m} پر رقم بھیجیں`,
    tidPlaceholder: 'ٹرانزیکشن آئی ڈی (TID) لکھیں',
    uploadReceipt: 'ادائیگی کی رسید اپلوڈ کریں',
    changeReceipt: 'رسید بدلیں',
    removeReceipt: 'ہٹائیں',
    receiptReady: 'رسید تصدیق کے لیے تیار ہے',
    callOwnerConfirmPayment: 'ادائیگی تصدیق کے لیے کال کریں',
    billSummary: 'بل کی تفصیل',
    promoPlaceholder: 'پرومو کوڈ (RAMZAN200)',
    applyBtn: 'لگائیں',
    subtotal: 'کل سامان',
    deliveryCharges: 'ڈیلیوری فیس',
    promoDiscount: 'رعایت / ڈسکاؤنٹ',
    grandTotal: 'کل رقم',
    freeDeliveryUnlock: (a) => `مفت ڈیلیوری کے لیے Rs. ${a.toLocaleString()} کا مزید سامان شامل کریں!`,
    freeLabel: 'مفت',
    orderViaApp: 'ایپ سے آرڈر کریں',
    orderViaWhatsapp: 'واٹس ایپ پر آرڈر کریں',
    orderTracking: 'میرے آرڈرز اور ٹریکنگ',
    liveStatusSub: 'صرف آپ کے آرڈرز کی تازہ صورتحال',
    estimatedArrival: 'پہنچنے کا متوقع وقت',
    orderProgress: 'آرڈر کی صورتحال',
    riderOnWay: 'رائیڈر راستے میں ہے',
    sealedAwaiting: 'پیک ہو چکا ہے',
    receivedAtStore: 'دکان پر موصول ہوا',
    acceptedAtStore: 'دکاندار نے قبول کر لیا',
    deliveringTo: 'پتہ',
    callRider: 'دکان کو کال',
    whatsappStore: 'واٹس ایپ دکان',
    historyHeading: 'میرے پچھلے آرڈرز',
    oneTapReorder: 'ایک کلک دوبارہ آرڈر',
    reorder: 'دوبارہ آرڈر',
    noOrdersYet: 'آپ نے ابھی تک کوئی آرڈر نہیں دیا۔',
    noOrdersHint: 'ہوم اسکرین سے سامان شامل کریں اور ایپ سے آرڈر کریں۔',
    privacyNote: 'محفوظ ویو: آپ کو صرف اپنے آرڈرز نظر آتے ہیں۔',
    selectWeight: 'وزن / پیک منتخب کریں',
    addBtn: 'ٹوکری میں ڈالیں',
    expressDeliveryInfo: (a) => `${a} میں 45 سے 60 منٹ ایکسپریس ڈیلیوری`,
    mahanaEligible: 'ماہانہ راشن فوری دوبارہ آرڈر کے لیے دستیاب',
    setupTitle: 'پہلی بار اکاؤنٹ سیٹ اپ',
    setupSub: 'اپنا نام، نمبر اور پتہ ایک بار محفوظ کریں — کوئی OTP نہیں، اگلی بار سیدھا اسٹور کھلے گا۔',
    setupSaveBtn: 'محفوظ کریں اور خریداری شروع کریں',
    setupPrivacyBadge: 'آپ کی معلومات محفوظ ہیں اور صرف آرڈر پر دکاندار کو نظر آتی ہیں۔',
    accountTitle: 'میرا ڈیلیوری اکاؤنٹ',
    accountSub: 'اپنا نام، فون نمبر یا پتہ کبھی بھی تبدیل کریں۔',
    saveAccountBtn: 'تبدیلیاں محفوظ کریں',
    tagline: 'تازہ کریانہ اور ماہانہ راشن تیز تر آپ کے دروازے پر۔',
    trustFooter: 'COD • جاز کیش • ایزی پیسہ • بینک ٹرانسفر',
    ownerPortalLink: 'دکاندار لاگ ان (/admin)',
    ownerPanelTag: 'دکاندار پینل',
    storeOwnerDashboard: 'دکاندار ڈیش بورڈ',
    adminSubtitle: 'لائیو آرڈر الرٹ، روزمرہ نرخ، تصاویر، ڈسکاؤنٹ اور سیٹنگز۔',
    navLiveOrders: 'لائیو آرڈرز',
    navInventory: 'سامان اور تصاویر',
    navSales: 'فروخت رپورٹ',
    navSettings: 'دکان سیٹنگز',
    storeStatus: 'دکان اسٹیٹس',
    acceptingOrders: 'کھلی ہے',
    paused: 'عارضی بند',
    soundAlertOn: 'آواز الرٹ: آن',
    soundAlertOff: 'آواز الرٹ: آف',
    testVoiceAlert: 'آواز ٹیسٹ کریں',
    addProduct: 'نئی چیز',
    openCustomerStore: 'کسٹمر اسٹور',
    lockAdmin: 'لاگ آؤٹ / لاک',
    incomingOrders: 'نئے اور جاری آرڈرز',
    filterAll: 'سب',
    filterNew: 'نئے',
    filterDispatched: 'روانہ',
    filterDelivered: 'پہنچ گئے',
    callBtn: 'کال',
    whatsappBtn: 'واٹس ایپ',
    openMapsPin: 'میپس پن کھولیں',
    itemizedBill: 'آرڈر کی فہرست',
    collectCash: 'نقد وصول کریں (COD)',
    paidLabel: 'آن لائن ادائیگی',
    acceptBtn: 'قبول',
    packBtn: 'پیک',
    dispatchRider: 'روانہ',
    markDelivered: 'پہنچ گیا',
    cancelBtn: 'منسوخ',
    reopenOrder: 'دوبارہ کھولیں',
    dismissBtn: 'بند کریں',
    newOrderBanner: 'نیا آرڈر آیا ہے! (New Order Received)',
    dailyRatesHeading: 'روزانہ بدلنے والے نرخ (آٹا، چینی، تیل)',
    todaySales: 'آج کی فروخت',
    weeklySales: 'ہفتہ وار فروخت',
    monthlySales: 'ماہانہ فروخت',
    pendingCod: 'باقی COD رقم',
    addNewProductTitle: 'نئی پروڈکٹ شامل کریں',
    syncsLive: 'کسٹمر ایپ پر فوراً اپ ڈیٹ ہوتا ہے',
    productName: 'پروڈکٹ کا نام *',
    categoryLabel: 'کیٹیگری *',
    livePriceLabel: 'قیمت (Rs.) *',
    discountLabel: 'ڈسکاؤنٹ %',
    unitLabel: 'وزن / یونٹ',
    uploadPhoto: 'تصویر اپلوڈ',
    changePhoto: 'تصویر بدلیں',
    removePhotoIcon: 'ڈیفالٹ آئیکون رکھیں',
    defaultIconBadge: 'ڈیفالٹ آئیکون',
    saveProduct: '+ محفوظ کریں',
    editBtn: 'ترمیم',
    deleteBtn: 'حذف',
    catalogRatesHeading: 'پروڈکٹس، قیمتیں اور تصاویر',
    productCol: 'پروڈکٹ',
    variantCol: 'وزن',
    stockCol: 'اسٹاک',
    actionCol: 'عمل',
    updateBtn: 'محفوظ',
    restockBtn: 'دستیاب کریں',
    deliveryRulesTitle: 'ڈیلیوری فیس اور مفت ڈیلیوری کی حد',
    minOrderLabel: 'کم از کم آرڈر (Rs.)',
    deliveryFeeLabel: 'ڈیلیوری فیس (Rs.)',
    freeThresholdLabel: 'مفت ڈیلیوری اس سے اوپر (Rs.)',
    storeBrandingTitle: 'لوگو، ادائیگی نمبر اور پاس ورڈ',
    storeNameLabel: 'دکان کا نام',
    ownerPhoneLabel: 'دکاندار کال / واٹس ایپ نمبر',
    storeLogoLabel: 'دکان کا لوگو',
    uploadLogoBtn: 'لوگو اپلوڈ',
    resetLogoBtn: 'پہلے والا لوگو',
    jazzcashLabel: 'جاز کیش اکاؤنٹ',
    easypaisaLabel: 'ایزی پیسہ اکاؤنٹ',
    bankLabel: 'بینک ٹرانسفر تفصیل',
    ownerPasswordLabel: 'ایڈمن پینل پاس ورڈ',
    saveSettingsBtn: 'سیٹنگز محفوظ کریں',
    resetDemoBtn: 'ڈیمو ڈیٹا ری سیٹ',
    activePromosTitle: 'موجودہ آفرز اور پرومو کوڈز',
    createCouponBtn: '+ نئی آفر',
    saveCouponBtn: 'آفر محفوظ کریں',
    activeLabel: 'فعال',
    pausedLabel: 'بند',
    passwordGateTitle: 'دکاندار پاس ورڈ',
    passwordGateSub: 'ایک بار پاس ورڈ درج کریں، اس ڈیوائس پر لاگ ان محفوظ رہے گا۔',
    enterPasswordPlaceholder: 'ایڈمن پاس ورڈ لکھیں',
    unlockAdminBtn: 'ایڈمن پینل کھولیں',
    invalidPasswordMsg: 'غلط پاس ورڈ ہے۔ دوبارہ کوشش کریں۔',
    backToStore: 'کسٹمر ایپ پر واپس',
    statuses: {
      'Order Placed': 'آرڈر موصول',
      Accepted: 'قبول ہو گیا',
      Packed: 'پیک ہو گیا',
      'Out for Delivery': 'راستے میں',
      Delivered: 'پہنچ گیا',
      Cancelled: 'منسوخ',
    },
    payments: {
      COD: 'کیش (COD)',
      JazzCash: 'جاز کیش',
      EasyPaisa: 'ایزی پیسہ',
      'Bank Transfer': 'بینک ٹرانسفر',
    },
  },
};
