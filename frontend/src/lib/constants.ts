export const STOCK_STATUS = {
  IN_STOCK: { label: '재고 있음', color: 'bg-green-500' },
  SOLD_OUT: { label: '품절', color: 'bg-red-500' },
  UNKNOWN: { label: '미확인', color: 'bg-neutral-400' },
} as const;

export type StockStatus = keyof typeof STOCK_STATUS;

export const STORE_CATEGORIES = [
  '카페',
  '베이커리',
  '분식',
  '디저트',
  '편의점',
  '기타',
] as const;

export const PRODUCT_CATEGORIES = [
  '간식',
  '음료',
  '빵',
  '디저트',
  '과자',
  '기타',
] as const;

export const QUANTITY_LEVEL = {
  LOW: { label: '적음', color: 'bg-amber-100 text-amber-700' },
  HIGH: { label: '많음', color: 'bg-emerald-100 text-emerald-700' },
  UNKNOWN: { label: '모름', color: 'bg-neutral-100 text-neutral-500' },
} as const;

export type QuantityLevel = keyof typeof QUANTITY_LEVEL;
