"use client"
import { useBooking, carLabel } from './BookingContext';
import { FUEL_TYPES } from '@/app/Data/site';

/* The customer's car at the top of the service menu, with Change. */
export default function CarBar() {
  const { ready, car, openCarPicker, openCart, cart } = useBooking();
  const fuel = FUEL_TYPES.find((f) => f.key === car?.fuel)?.label;

  return (
    <div className="pb-carbar">
      <span className="pb-carbar-icon"><i className="bi bi-car-front-fill"></i></span>
      <div className="pb-carbar-text">
        {ready && car ? (
          <>
            <strong>{carLabel(car)}</strong>
            <small>{[car.make, fuel].filter(Boolean).join(' · ')}</small>
          </>
        ) : (
          <>
            <strong>Which car is it for?</strong>
            <small>Select your car to add services and book</small>
          </>
        )}
      </div>
      <button type="button" className="pb-btn-outline" onClick={openCarPicker}>
        {ready && car ? <><i className="bi bi-arrow-repeat"></i> Change car</> : <><i className="bi bi-plus-lg"></i> Select your car</>}
      </button>
      {ready && cart.length > 0 && (
        <button type="button" className="pb-btn-solid" onClick={openCart}>
          <i className="bi bi-cart3"></i> Cart ({cart.length})
        </button>
      )}
    </div>
  );
}
