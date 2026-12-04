"use client"
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useBooking, carLabel } from './BookingContext';
import { SERVICE_CATEGORIES } from '@/app/Data/serviceMenu';
import { SITE } from '@/app/Data/site';

/* Booking strip under the hero: car + service, then straight to the menu. */
export default function QuickBook() {
  const router = useRouter();
  const { ready, car, openCarPicker } = useBooking();
  const [slug, setSlug] = useState(SERVICE_CATEGORIES[0].slug);

  return (
    <section className="pb-quickbook-wrap">
      <div className="container">
        <div className="pb-quickbook">
          <div className="pb-qb-title">
            <h2>Book a service in a few minutes</h2>
            <p>Abu Dhabi · Dubai · Sharjah · Al Ain</p>
          </div>
          <button type="button" className="pb-qb-field" onClick={openCarPicker}>
            <small>Your car</small>
            <strong>{ready && car ? carLabel(car) : 'Select make & model'}</strong>
            <i className="bi bi-chevron-down"></i>
          </button>
          <label className="pb-qb-field">
            <small>Service</small>
            <select value={slug} onChange={(e) => setSlug(e.target.value)} aria-label="Service">
              {SERVICE_CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
          </label>
          <button type="button" className="cs_btn cs_style_1" onClick={() => router.push(`/services/${slug}`)}>
            <span>See packages</span><i className="bi bi-arrow-right"></i>
          </button>
          <a href={`tel:${SITE.phone}`} className="pb-qb-call"><i className="bi bi-telephone-fill"></i> {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
