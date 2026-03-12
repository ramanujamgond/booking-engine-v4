"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartRoom {
  roomId: number;
  roomName: string;
  image: string;
  baseRate: number;
  mealPlanId: string;
  mealPlanPrice: number;
  adults: number;
  children: number;
}

export interface SearchParams {
  checkIn: string;
  checkOut: string;
  totalAdults: number;
  totalChildren: number;
  totalInfants?: number;
}

export interface AppliedCoupon {
  code: string;
  discount: number;
  description: string;
  type: "percentage" | "fixed";
}

export type Currency = "USD" | "EUR" | "GBP" | "INR" | "AUD" | "CAD" | "SGD" | "AED" | "JPY" | "CNY" | "HKD" | "NZD" | "CHF" | "SEK" | "NOK" | "DKK" | "ZAR" | "MXN" | "BRL" | "THB" | "MYR" | "IDR" | "PHP" | "KRW" | "TWD" | "VND" | "RUB" | "TRY" | "PLN" | "CZK" | "HUF" | "RON" | "ILS" | "SAR" | "QAR" | "KWD" | "BHD" | "OMR" | "JOD" | "EGP" | "MAD" | "KES" | "NGN" | "GHS" | "UGX" | "TZS" | "ZMW" | "MWK" | "RWF" | "ETB" | "DZD" | "TND" | "LYD" | "SDG" | "SSP" | "SOS" | "DJF" | "ERN" | "MRU" | "GMD" | "SLL" | "LRD" | "GNF" | "CDF" | "XAF" | "XOF" | "AOA" | "MZN" | "BWP" | "SZL" | "LSL" | "NAD" | "ZWL" | "MGA" | "MUR" | "SCR" | "KMF" | "CVE" | "STN" | "SHP" | "FKP" | "GIP" | "JEP" | "GGP" | "IMP";

export const currencyConfig: Record<Currency, { symbol: string; rate: number; name: string; decimals: number; flag: string }> = {
  // Major Currencies
  USD: { symbol: "$", rate: 1, name: "US Dollar", decimals: 2, flag: "🇺🇸" },
  EUR: { symbol: "€", rate: 0.92, name: "Euro", decimals: 2, flag: "🇪🇺" },
  GBP: { symbol: "£", rate: 0.79, name: "British Pound", decimals: 2, flag: "🇬🇧" },
  
  // Asia Pacific
  INR: { symbol: "₹", rate: 83.5, name: "Indian Rupee", decimals: 2, flag: "🇮🇳" },
  AUD: { symbol: "A$", rate: 1.52, name: "Australian Dollar", decimals: 2, flag: "🇦🇺" },
  CAD: { symbol: "C$", rate: 1.36, name: "Canadian Dollar", decimals: 2, flag: "🇨🇦" },
  SGD: { symbol: "S$", rate: 1.34, name: "Singapore Dollar", decimals: 2, flag: "🇸🇬" },
  JPY: { symbol: "¥", rate: 149.5, name: "Japanese Yen", decimals: 0, flag: "🇯🇵" },
  CNY: { symbol: "¥", rate: 7.24, name: "Chinese Yuan", decimals: 2, flag: "🇨🇳" },
  HKD: { symbol: "HK$", rate: 7.83, name: "Hong Kong Dollar", decimals: 2, flag: "🇭🇰" },
  NZD: { symbol: "NZ$", rate: 1.65, name: "New Zealand Dollar", decimals: 2, flag: "🇳🇿" },
  KRW: { symbol: "₩", rate: 1320, name: "South Korean Won", decimals: 0, flag: "🇰🇷" },
  THB: { symbol: "฿", rate: 35.2, name: "Thai Baht", decimals: 2, flag: "🇹🇭" },
  MYR: { symbol: "RM", rate: 4.47, name: "Malaysian Ringgit", decimals: 2, flag: "🇲🇾" },
  IDR: { symbol: "Rp", rate: 15650, name: "Indonesian Rupiah", decimals: 0, flag: "🇮🇩" },
  PHP: { symbol: "₱", rate: 56.3, name: "Philippine Peso", decimals: 2, flag: "🇵🇭" },
  TWD: { symbol: "NT$", rate: 31.5, name: "Taiwan Dollar", decimals: 2, flag: "🇹🇼" },
  VND: { symbol: "₫", rate: 24500, name: "Vietnamese Dong", decimals: 0, flag: "🇻🇳" },
  
  // Middle East
  AED: { symbol: "د.إ", rate: 3.67, name: "UAE Dirham", decimals: 2, flag: "🇦🇪" },
  SAR: { symbol: "﷼", rate: 3.75, name: "Saudi Riyal", decimals: 2, flag: "🇸🇦" },
  QAR: { symbol: "﷼", rate: 3.64, name: "Qatari Riyal", decimals: 2, flag: "🇶🇦" },
  KWD: { symbol: "د.ك", rate: 0.31, name: "Kuwaiti Dinar", decimals: 3, flag: "🇰🇼" },
  BHD: { symbol: "د.ب", rate: 0.38, name: "Bahraini Dinar", decimals: 3, flag: "🇧🇭" },
  OMR: { symbol: "﷼", rate: 0.38, name: "Omani Rial", decimals: 3, flag: "🇴🇲" },
  JOD: { symbol: "د.ا", rate: 0.71, name: "Jordanian Dinar", decimals: 3, flag: "🇯🇴" },
  ILS: { symbol: "₪", rate: 3.65, name: "Israeli Shekel", decimals: 2, flag: "🇮🇱" },
  
  // Europe
  CHF: { symbol: "Fr", rate: 0.88, name: "Swiss Franc", decimals: 2, flag: "🇨🇭" },
  SEK: { symbol: "kr", rate: 10.45, name: "Swedish Krona", decimals: 2, flag: "🇸🇪" },
  NOK: { symbol: "kr", rate: 10.75, name: "Norwegian Krone", decimals: 2, flag: "🇳🇴" },
  DKK: { symbol: "kr", rate: 6.87, name: "Danish Krone", decimals: 2, flag: "🇩🇰" },
  PLN: { symbol: "zł", rate: 4.02, name: "Polish Zloty", decimals: 2, flag: "🇵🇱" },
  CZK: { symbol: "Kč", rate: 22.8, name: "Czech Koruna", decimals: 2, flag: "🇨🇿" },
  HUF: { symbol: "Ft", rate: 355, name: "Hungarian Forint", decimals: 0, flag: "🇭🇺" },
  RON: { symbol: "lei", rate: 4.57, name: "Romanian Leu", decimals: 2, flag: "🇷🇴" },
  RUB: { symbol: "₽", rate: 92.5, name: "Russian Ruble", decimals: 2, flag: "🇷🇺" },
  TRY: { symbol: "₺", rate: 32.5, name: "Turkish Lira", decimals: 2, flag: "🇹🇷" },
  
  // Americas
  MXN: { symbol: "Mex$", rate: 17.2, name: "Mexican Peso", decimals: 2, flag: "🇲🇽" },
  BRL: { symbol: "R$", rate: 4.98, name: "Brazilian Real", decimals: 2, flag: "🇧🇷" },
  
  // Africa
  ZAR: { symbol: "R", rate: 18.5, name: "South African Rand", decimals: 2, flag: "🇿🇦" },
  EGP: { symbol: "E£", rate: 48.5, name: "Egyptian Pound", decimals: 2, flag: "🇪🇬" },
  MAD: { symbol: "د.م.", rate: 9.95, name: "Moroccan Dirham", decimals: 2, flag: "🇲🇦" },
  KES: { symbol: "KSh", rate: 155, name: "Kenyan Shilling", decimals: 2, flag: "🇰🇪" },
  NGN: { symbol: "₦", rate: 1550, name: "Nigerian Naira", decimals: 2, flag: "🇳🇬" },
  GHS: { symbol: "₵", rate: 15.8, name: "Ghanaian Cedi", decimals: 2, flag: "🇬🇭" },
  UGX: { symbol: "USh", rate: 3750, name: "Ugandan Shilling", decimals: 0, flag: "🇺🇬" },
  TZS: { symbol: "TSh", rate: 2650, name: "Tanzanian Shilling", decimals: 0, flag: "🇹🇿" },
  ZMW: { symbol: "ZK", rate: 26.5, name: "Zambian Kwacha", decimals: 2, flag: "🇿🇲" },
  MWK: { symbol: "MK", rate: 1750, name: "Malawian Kwacha", decimals: 2, flag: "🇲🇼" },
  RWF: { symbol: "FRw", rate: 1350, name: "Rwandan Franc", decimals: 0, flag: "🇷🇼" },
  ETB: { symbol: "Br", rate: 125, name: "Ethiopian Birr", decimals: 2, flag: "🇪🇹" },
  DZD: { symbol: "د.ج", rate: 135, name: "Algerian Dinar", decimals: 2, flag: "🇩🇿" },
  TND: { symbol: "د.ت", rate: 3.12, name: "Tunisian Dinar", decimals: 3, flag: "🇹🇳" },
  LYD: { symbol: "ل.د", rate: 4.85, name: "Libyan Dinar", decimals: 3, flag: "🇱🇾" },
  SDG: { symbol: "ج.س.", rate: 600, name: "Sudanese Pound", decimals: 2, flag: "🇸🇩" },
  SSP: { symbol: "£", rate: 1300, name: "South Sudanese Pound", decimals: 2, flag: "🇸🇸" },
  SOS: { symbol: "Sh", rate: 570, name: "Somali Shilling", decimals: 2, flag: "🇸🇴" },
  DJF: { symbol: "Fdj", rate: 178, name: "Djiboutian Franc", decimals: 0, flag: "🇩🇯" },
  ERN: { symbol: "Nfk", rate: 15, name: "Eritrean Nakfa", decimals: 2, flag: "🇪🇷" },
  MRU: { symbol: "UM", rate: 39.5, name: "Mauritanian Ouguiya", decimals: 2, flag: "🇲🇷" },
  GMD: { symbol: "D", rate: 68, name: "Gambian Dalasi", decimals: 2, flag: "🇬🇲" },
  SLL: { symbol: "Le", rate: 22500, name: "Sierra Leonean Leone", decimals: 2, flag: "🇸🇱" },
  LRD: { symbol: "L$", rate: 195, name: "Liberian Dollar", decimals: 2, flag: "🇱🇷" },
  GNF: { symbol: "FG", rate: 8600, name: "Guinean Franc", decimals: 0, flag: "🇬🇳" },
  CDF: { symbol: "FC", rate: 2800, name: "Congolese Franc", decimals: 2, flag: "🇨🇩" },
  XAF: { symbol: "FCFA", rate: 605, name: "Central African CFA", decimals: 0, flag: "🌍" },
  XOF: { symbol: "CFA", rate: 605, name: "West African CFA", decimals: 0, flag: "🌍" },
  AOA: { symbol: "Kz", rate: 925, name: "Angolan Kwanza", decimals: 2, flag: "🇦🇴" },
  MZN: { symbol: "MT", rate: 63.5, name: "Mozambican Metical", decimals: 2, flag: "🇲🇿" },
  BWP: { symbol: "P", rate: 13.5, name: "Botswana Pula", decimals: 2, flag: "🇧🇼" },
  SZL: { symbol: "L", rate: 18.5, name: "Swazi Lilangeni", decimals: 2, flag: "🇸🇿" },
  LSL: { symbol: "L", rate: 18.5, name: "Lesotho Loti", decimals: 2, flag: "🇱🇸" },
  NAD: { symbol: "N$", rate: 18.5, name: "Namibian Dollar", decimals: 2, flag: "🇳🇦" },
  ZWL: { symbol: "Z$", rate: 6500, name: "Zimbabwean Dollar", decimals: 2, flag: "🇿🇼" },
  MGA: { symbol: "Ar", rate: 4550, name: "Malagasy Ariary", decimals: 2, flag: "🇲🇬" },
  MUR: { symbol: "₨", rate: 45.5, name: "Mauritian Rupee", decimals: 2, flag: "🇲🇺" },
  SCR: { symbol: "₨", rate: 13.5, name: "Seychellois Rupee", decimals: 2, flag: "🇸🇨" },
  KMF: { symbol: "CF", rate: 455, name: "Comorian Franc", decimals: 0, flag: "🇰🇲" },
  CVE: { symbol: "$", rate: 102, name: "Cape Verdean Escudo", decimals: 2, flag: "🇨🇻" },
  STN: { symbol: "Db", rate: 22.5, name: "São Tomé Dobra", decimals: 2, flag: "🇸🇹" },
  SHP: { symbol: "£", rate: 0.79, name: "Saint Helena Pound", decimals: 2, flag: "🇸🇭" },
  FKP: { symbol: "£", rate: 0.79, name: "Falkland Islands Pound", decimals: 2, flag: "🇫🇰" },
  GIP: { symbol: "£", rate: 0.79, name: "Gibraltar Pound", decimals: 2, flag: "🇬🇮" },
  JEP: { symbol: "£", rate: 0.79, name: "Jersey Pound", decimals: 2, flag: "🇯🇪" },
  GGP: { symbol: "£", rate: 0.79, name: "Guernsey Pound", decimals: 2, flag: "🇬🇬" },
  IMP: { symbol: "£", rate: 0.79, name: "Manx Pound", decimals: 2, flag: "🇮🇲" },
};

export const popularCurrencies: Currency[] = ["USD", "EUR", "GBP", "INR", "AUD", "CAD", "SGD", "AED", "JPY", "CNY"];

export function formatPrice(amount: number, currency: Currency): string {
  const config = currencyConfig[currency];
  const { symbol, rate, decimals } = config;
  const converted = amount * rate;
  
  // Round based on currency decimals
  const rounded = decimals === 0 
    ? Math.round(converted)
    : Math.round(converted * Math.pow(10, decimals)) / Math.pow(10, decimals);
  
  // Use en-US locale for consistent server/client rendering
  return `${symbol}${rounded.toLocaleString('en-US', { 
    minimumFractionDigits: decimals, 
    maximumFractionDigits: decimals 
  })}`;
}

interface BookingState {
  search: SearchParams;
  cart: CartRoom[];
  selectedAddOns: number[];
  configuringRoom: number | null;
  currency: Currency;
  appliedCoupon: AppliedCoupon | null;
}

interface BookingContextType {
  state: BookingState;
  setSearch: (s: SearchParams) => void;
  openRoomConfig: (roomId: number) => void;
  closeRoomConfig: () => void;
  addToCart: (item: CartRoom) => void;
  addToCartAndClose: (items: CartRoom[]) => void;
  removeFromCart: (index: number) => void;
  toggleAddOn: (id: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  nights: number;
  assignedAdults: number;
  assignedChildren: number;
  remainingAdults: number;
  remainingChildren: number;
  cartTotal: number;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  fp: (amount: number) => string;
}

const BookingContext = createContext<BookingContextType | null>(null);

// Mock coupon database
const mockCoupons: Record<string, AppliedCoupon> = {
  "SAVE20": { code: "SAVE20", discount: 20, description: "20% off your booking", type: "percentage" },
  "WELCOME50": { code: "WELCOME50", discount: 50, description: "$50 off first booking", type: "fixed" },
  "SUMMER25": { code: "SUMMER25", discount: 25, description: "25% summer discount", type: "percentage" },
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>({
    search: { checkIn: "2026-03-15", checkOut: "2026-03-18", totalAdults: 2, totalChildren: 0, totalInfants: 0 },
    cart: [],
    selectedAddOns: [],
    configuringRoom: null,
    currency: "USD", // Always start with USD for SSR
    appliedCoupon: null,
  });

  // Load saved currency from localStorage after hydration
  useEffect(() => {
    const savedCurrency = localStorage.getItem('hotelkite_currency');
    if (savedCurrency && savedCurrency !== state.currency) {
      setState((s) => ({ ...s, currency: savedCurrency as Currency }));
    }
  }, []);

  const nights = Math.max(1, Math.round(
    (new Date(state.search.checkOut).getTime() - new Date(state.search.checkIn).getTime()) / 86400000
  ));

  const assignedAdults = state.cart.reduce((s, r) => s + r.adults, 0);
  const assignedChildren = state.cart.reduce((s, r) => s + r.children, 0);
  const remainingAdults = state.search.totalAdults - assignedAdults;
  const remainingChildren = state.search.totalChildren - assignedChildren;

  const cartTotal = state.cart.reduce(
    (s, r) => s + (r.baseRate + r.mealPlanPrice) * nights, 0
  );

  const setSearch = (search: SearchParams) =>
    setState((s) => ({ ...s, search, cart: [] }));

  const openRoomConfig = (roomId: number) =>
    setState((s) => ({ ...s, configuringRoom: roomId }));

  const closeRoomConfig = () =>
    setState((s) => ({ ...s, configuringRoom: null }));

  const addToCart = (item: CartRoom) =>
    setState((s) => ({ ...s, cart: [...s.cart, item] }));

  const addToCartAndClose = (items: CartRoom[]) =>
    setState((s) => ({ ...s, cart: [...s.cart, ...items], configuringRoom: null }));

  const removeFromCart = (index: number) =>
    setState((s) => ({ ...s, cart: s.cart.filter((_, i) => i !== index) }));

  const toggleAddOn = (id: number) =>
    setState((s) => ({
      ...s,
      selectedAddOns: s.selectedAddOns.includes(id)
        ? s.selectedAddOns.filter((a) => a !== id)
        : [...s.selectedAddOns, id],
    }));

  const applyCoupon = (code: string): boolean => {
    const coupon = mockCoupons[code.toUpperCase()];
    if (coupon) {
      setState((s) => ({ ...s, appliedCoupon: coupon }));
      return true;
    }
    return false;
  };

  const removeCoupon = () =>
    setState((s) => ({ ...s, appliedCoupon: null }));

  const setCurrency = (c: Currency) => {
    setState((s) => ({ ...s, currency: c }));
    if (typeof window !== 'undefined') {
      localStorage.setItem('hotelkite_currency', c);
    }
  };

  const fp = (amount: number) => formatPrice(amount, state.currency);

  return (
    <BookingContext.Provider value={{
      state, setSearch, openRoomConfig, closeRoomConfig,
      addToCart, addToCartAndClose, removeFromCart, toggleAddOn,
      applyCoupon, removeCoupon,
      nights, assignedAdults, assignedChildren,
      remainingAdults, remainingChildren, cartTotal,
      currency: state.currency, setCurrency, fp,
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
