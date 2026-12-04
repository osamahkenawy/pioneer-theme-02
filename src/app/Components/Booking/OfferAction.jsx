"use client"
import Link from 'next/link';
import { OFFERS } from '@/app/Data/offers';
import { ALL_PACKAGES } from '@/app/Data/serviceMenu';
import { useBooking } from './BookingContext';

/* The offer's main button: add its package to the cart, or open its page. */
export default function OfferAction({ offerId }) {
  const { requestAdd } = useBooking();
  const o = OFFERS.find((x) => x.id === offerId);
  const pkg = o?.packageId && ALL_PACKAGES.find((p) => p.id === o.packageId);
  if (pkg) {
    return <button type="button" className="cs_btn cs_style_1" onClick={() => requestAdd(pkg)}><span>Book this offer</span><i className="bi bi-arrow-right"></i></button>;
  }
  return <Link href={o?.href || '/contact'} className="cs_btn cs_style_1"><span>Learn more</span><i className="bi bi-arrow-right"></i></Link>;
}
