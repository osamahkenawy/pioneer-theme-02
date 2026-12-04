"use client"
/*
 * Booking state shared by every page: the customer's car and the cart of
 * service packages. Kept in localStorage so it survives page changes and a
 * reload. Also renders the car picker, the cart drawer and the toast, so any
 * component can open them through useBooking().
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import CarPicker from './CarPicker';
import CartDrawer from './CartDrawer';

const STORAGE_KEY = 'pioneer.booking.v1';
const BookingCtx = createContext(null);

export const useBooking = () => {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
};

export const carLabel = (car) =>
  car ? [car.make, car.model, car.year].filter(Boolean).join(' ') : '';

// What the cart keeps of a package: enough to show it without the menu.
const snapshot = (p) => ({
  id: p.id,
  title: p.title,
  categoryTitle: p.categoryTitle || '',
  duration: p.duration || '',
  price: p.price ?? null,
});

export default function BookingProvider({ children }) {
  const [car, setCarState] = useState(null);
  const [cart, setCart] = useState([]);
  const [ready, setReady] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const pendingRef = useRef(null); // a package waiting for the car to be chosen
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved?.car) setCarState(saved.car);
      if (Array.isArray(saved?.cart)) setCart(saved.cart);
    } catch { /* a broken entry is ignored */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ car, cart })); } catch { /* private mode */ }
  }, [car, cart, ready]);

  // Lock the page behind an open drawer; Esc closes it.
  useEffect(() => {
    const open = pickerOpen || cartOpen;
    document.body.classList.toggle('pb-no-scroll', open);
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setPickerOpen(false); setCartOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pickerOpen, cartOpen]);

  const notify = useCallback((text) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart = useCallback((pkg, { open = true } = {}) => {
    setCart((c) => (c.some((x) => x.id === pkg.id) ? c : [...c, snapshot(pkg)]));
    notify(`${pkg.title} added to your cart`);
    if (open) setCartOpen(true);
  }, [notify]);

  const removeFromCart = useCallback((id) => setCart((c) => c.filter((x) => x.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);
  const inCart = useCallback((id) => cart.some((x) => x.id === id), [cart]);

  // Adding a package needs the car first (the right parts and price depend on it).
  const requestAdd = useCallback((pkg) => {
    if (car) { addToCart(pkg); return; }
    pendingRef.current = pkg;
    setCartOpen(false);
    setPickerOpen(true);
  }, [car, addToCart]);

  const openCarPicker = useCallback(() => { setCartOpen(false); setPickerOpen(true); }, []);

  const finishCar = useCallback((next) => {
    setCarState(next);
    setPickerOpen(false);
    const pkg = pendingRef.current;
    pendingRef.current = null;
    if (pkg) addToCart(pkg);
    else notify(`${carLabel(next)} selected`);
  }, [addToCart, notify]);

  const value = useMemo(() => ({
    ready, car, cart,
    setCar: finishCar,
    clearCar: () => setCarState(null),
    addToCart, removeFromCart, clearCart, inCart, requestAdd,
    openCarPicker,
    openCart: () => { setPickerOpen(false); setCartOpen(true); },
    closeCart: () => setCartOpen(false),
    notify,
  }), [ready, car, cart, finishCar, addToCart, removeFromCart, clearCart, inCart, requestAdd, openCarPicker, notify]);

  return (
    <BookingCtx.Provider value={value}>
      {children}
      <CarPicker
        open={pickerOpen}
        initial={car}
        onClose={() => { pendingRef.current = null; setPickerOpen(false); }}
        onDone={finishCar}
      />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <div className={`pb-toast ${toast ? 'is-shown' : ''}`} role="status" aria-live="polite">
        <i className="bi bi-check-circle-fill"></i> {toast}
      </div>
    </BookingCtx.Provider>
  );
}
