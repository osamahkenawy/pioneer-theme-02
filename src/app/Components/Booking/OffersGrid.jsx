"use client"
import Link from 'next/link';
import Image from 'next/image';
import { OFFERS } from '@/app/Data/offers';
import { ALL_PACKAGES } from '@/app/Data/serviceMenu';
import { useBooking } from './BookingContext';
import SectionTitle from '../Common/SectionTitle';

export default function OffersGrid({ withTitle = true, compact = false }) {
  const { requestAdd } = useBooking();
  return (
    <section className={`pb-section ${compact ? '' : 'pb-section-gray'}`}>
      <div className="container">
        {withTitle && (
          <div className="pb-section-head pb-head-row">
            <SectionTitle SubTitle="Offers" Title="Current offers" />
            <Link href="/offers" className="pb-link">All offers <i className="bi bi-arrow-right"></i></Link>
          </div>
        )}
        <div className="pb-offer-grid">
          {OFFERS.map((o) => {
            const pkg = o.packageId && ALL_PACKAGES.find((p) => p.id === o.packageId);
            return (
              <article key={o.id} className="pb-offer">
                <Link href={`/offers/${o.id}`} className="pb-offer-img">
                  <Image src={o.img} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" />
                  <span className="pb-badge pb-badge-accent">{o.tag}</span>
                </Link>
                <div className="pb-offer-body">
                  <h3><Link href={`/offers/${o.id}`}>{o.title}</Link></h3>
                  <p>{o.text}</p>
                  {!compact && o.terms && <p className="pb-fine">{o.terms}</p>}
                  {pkg ? (
                    <button type="button" className="pb-add" onClick={() => requestAdd(pkg)}>
                      <i className="bi bi-cart-plus"></i> Book this offer
                    </button>
                  ) : (
                    <Link href={o.href || `/offers/${o.id}`} className="pb-add"><i className="bi bi-arrow-right"></i> Learn more</Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
