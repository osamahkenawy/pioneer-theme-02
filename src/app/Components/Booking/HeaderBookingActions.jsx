"use client"
import Link from 'next/link';
import { useCallback, useState } from 'react';
import { useBooking } from './BookingContext';
import MenuDrawer from './MenuDrawer';

/* Header right: cart with count, Book a Service, and the full menu. */
export default function HeaderBookingActions() {
  const { ready, cart, openCart } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const count = ready ? cart.length : 0;
  return (
    <div className="pb-header-actions">
      <button type="button" className="pb-cart-btn" onClick={openCart} aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}>
        <i className="bi bi-cart3"></i>
        {count > 0 && <span className="pb-cart-count">{count}</span>}
      </button>
      <div className="solutek-btn2 pb-hide-sm">
        <Link href="/services" className="cs_btn cs_style_1">
          <span>Book a Service</span>
          <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
      <button type="button" className="pb-cart-btn pb-menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
        <i className="bi bi-list"></i>
      </button>
      <MenuDrawer open={menuOpen} onClose={closeMenu} />
    </div>
  );
}
