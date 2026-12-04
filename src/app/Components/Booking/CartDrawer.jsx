"use client"
import Link from 'next/link';
import { useBooking, carLabel } from './BookingContext';
import { cartTotals } from './cartTotals';
import { FUEL_TYPES } from '@/app/Data/site';
import { formatAed } from '@/app/Data/serviceMenu';

export default function CartDrawer({ open, onClose }) {
  const { car, cart, removeFromCart, openCarPicker } = useBooking();
  const totals = cartTotals(cart);
  const fuel = FUEL_TYPES.find((f) => f.key === car?.fuel)?.label;

  return (
    <div className={`pb-drawer-wrap ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="pb-drawer-backdrop" onClick={onClose}></div>
      <aside className="pb-drawer pb-drawer-cart" role="dialog" aria-modal="true" aria-label="Your cart">
        <div className="pb-drawer-head">
          <span className="pb-icon-btn pb-ghost"></span>
          <div className="pb-drawer-title">
            <h3>Your <span className="cs_accent_color">cart</span></h3>
            <p>{cart.length ? `${cart.length} service${cart.length > 1 ? 's' : ''} selected` : 'No services yet'}</p>
          </div>
          <button type="button" className="pb-icon-btn" onClick={onClose} aria-label="Close">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="pb-drawer-body">
          <div className="pb-cart-car">
            <i className="bi bi-car-front-fill"></i>
            <div>
              {car ? (<><strong>{carLabel(car)}</strong><small>{fuel}</small></>) : (<><strong>No car selected</strong><small>Packages depend on your car</small></>)}
            </div>
            <button type="button" className="pb-link" onClick={openCarPicker}>{car ? 'Change' : 'Add car'}</button>
          </div>

          {cart.length === 0 ? (
            <div className="pb-cart-empty">
              <i className="bi bi-cart3"></i>
              <h4>Ready to book a service?</h4>
              <p>You haven&apos;t added any services yet. Browse the service menu and pick what your car needs.</p>
              <Link href="/services" className="cs_btn cs_style_1" onClick={onClose}><span>Browse services</span><i className="bi bi-arrow-right"></i></Link>
            </div>
          ) : (
            <ul className="pb-cart-list">
              {cart.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.categoryTitle}{item.duration ? ` · ${item.duration}` : ''}</small>
                  </div>
                  <span className="pb-cart-price">{item.price != null ? formatAed(item.price) : 'On inspection'}</span>
                  <button type="button" className="pb-icon-btn pb-danger" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`}>
                    <i className="bi bi-trash3"></i>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="pb-drawer-foot">
            <div className="pb-total">
              <span>Estimated total</span>
              <strong>{totals.allPriced ? formatAed(totals.sum) : totals.sum ? `From ${formatAed(totals.sum)}` : 'Confirmed after inspection'}</strong>
            </div>
            <p className="pb-fine">Your service advisor confirms the final price on the estimate. No work starts before you approve it.</p>
            <Link href="/booking" className="cs_btn cs_style_1 w-100 justify-content-center" onClick={onClose}>
              <span>Continue to booking</span><i className="bi bi-arrow-right"></i>
            </Link>
            <Link href="/services" className="pb-link pb-center" onClick={onClose}>Add more services</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
