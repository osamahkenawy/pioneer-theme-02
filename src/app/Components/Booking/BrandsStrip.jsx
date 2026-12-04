"use client"
import { CAR_MAKES } from '@/app/Data/carCatalog';
import { useBooking } from './BookingContext';

const SHOWN = CAR_MAKES.slice(0, 18);

/* "Any make, any model": the makes Pioneer services; a click starts the car picker. */
export default function BrandsStrip() {
  const { openCarPicker } = useBooking();
  return (
    <section className="pb-section pb-brands">
      <div className="container">
        <div className="pb-brands-in">
          <div className="pb-brands-text">
            <h2 className="cs_fs_40">Any make. Any model.</h2>
            <p>From fleet vans and pick-ups to luxury SUVs and EVs, our technicians work on all major brands.</p>
            <button type="button" className="cs_btn cs_style_1" onClick={openCarPicker}><span>Find my car</span><i className="bi bi-arrow-right"></i></button>
          </div>
          <ul className="pb-brand-cloud">
            {SHOWN.map((m) => <li key={m}>{m}</li>)}
            <li className="pb-brand-more">+{CAR_MAKES.length - SHOWN.length} more</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
