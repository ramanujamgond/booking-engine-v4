"use client";
import { createContext, useContext, useState, ReactNode } from "react";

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
}

export type Currency = "USD" | "INR" | "EUR";

export const currencyConfig: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: "$", rate: 1 },
  INR: { symbol: "₹", rate: 83.5 },
  EUR: { symbol: "€", rate: 0.92 },
};

export function formatPrice(amount: number, currency: Currency): string {
  const { symbol, rate } = currencyConfig[currency];
  const converted = Math.round(amount * rate);
  return `${symbol}${converted.toLocaleString()}`;
}

interface BookingState {
  search: SearchParams;
  cart: CartRoom[];
  selectedAddOns: number[];
  configuringRoom: number | null;
  currency: Currency;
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

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>({
    search: { checkIn: "2026-03-15", checkOut: "2026-03-18", totalAdults: 2, totalChildren: 0 },
    cart: [],
    selectedAddOns: [],
    configuringRoom: null,
    currency: "USD" as Currency,
  });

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

  const setCurrency = (c: Currency) =>
    setState((s) => ({ ...s, currency: c }));

  const fp = (amount: number) => formatPrice(amount, state.currency);

  return (
    <BookingContext.Provider value={{
      state, setSearch, openRoomConfig, closeRoomConfig,
      addToCart, addToCartAndClose, removeFromCart, toggleAddOn,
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
