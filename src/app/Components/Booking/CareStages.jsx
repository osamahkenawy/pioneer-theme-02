import Link from 'next/link';
import Image from 'next/image';
import SectionTitle from '../Common/SectionTitle';

const CARDS = [
  { icon: 'bi-file-earmark-check', title: 'Service Contract', text: 'Scheduled servicing for one, two or three years at today\'s price, priced for your car.', href: '/service-contracts', img: '/assets/img/pioneer/tech-engine.webp' },
  { icon: 'bi-shield-check', title: 'Extended Warranty', text: 'Cover for major repairs after the factory warranty ends, including EV and hybrid batteries.', href: '/extended-warranty', img: '/assets/img/pioneer/customer-lounge.webp' },
  { icon: 'bi-truck-front', title: 'Fleet Management', text: 'Maintenance contracts, on-account billing and online approvals for company vehicles.', href: '/fleet-management', img: '/assets/img/pioneer/workshop-floor.webp' },
];

/* "Care for every stage": the programmes beyond a single visit. */
export default function CareStages() {
  return (
    <section className="pb-section">
      <div className="container">
        <div className="pb-section-head text-center">
          <SectionTitle SubTitle="Beyond one visit" Title="Care for every chapter of ownership" />
        </div>
        <div className="pb-stage-grid">
          {CARDS.map((c) => (
            <Link key={c.title} href={c.href} className="pb-stage">
              <span className="pb-stage-img"><Image src={c.img} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" /></span>
              <span className="pb-stage-icon"><i className={`bi ${c.icon}`}></i></span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="pb-link">Know more <i className="bi bi-arrow-right"></i></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
