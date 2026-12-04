import { notFound } from 'next/navigation';
import Image from 'next/image';
import BreadCumb from '@/app/Components/Common/BreadCumb';
import OfferAction from '@/app/Components/Booking/OfferAction';
import OffersGrid from '@/app/Components/Booking/OffersGrid';
import { OFFERS } from '@/app/Data/offers';

export function generateStaticParams() {
  return OFFERS.map((o) => ({ id: o.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const o = OFFERS.find((x) => x.id === id);
  return o ? { title: o.title, description: o.text } : {};
}

export default async function OfferPage({ params }) {
  const { id } = await params;
  const offer = OFFERS.find((o) => o.id === id);
  if (!offer) notFound();
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Offers" />
      <section className="pb-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="pb-program-img pb-offer-hero">
                <Image src={offer.img} alt="" fill sizes="(max-width: 992px) 100vw, 50vw" />
              </div>
            </div>
            <div className="col-lg-6">
              <span className="pb-badge pb-badge-accent mb-3">{offer.tag}</span>
              <h2 className="cs_section_title cs_fs_40 mb-3">{offer.title}</h2>
              <p className="pb-lead-text">{offer.text}</p>
              {offer.terms && <p className="pb-fine"><i className="bi bi-info-circle"></i> {offer.terms}</p>}
              <OfferAction offerId={offer.id} />
            </div>
          </div>
        </div>
      </section>
      <OffersGrid withTitle={false} compact />
    </div>
  );
}
