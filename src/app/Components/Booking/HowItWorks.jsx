import SectionTitle from '../Common/SectionTitle';
import Link from 'next/link';
import { SITE } from '@/app/Data/site';

const STEPS = [
  { icon: 'bi-ui-checks-grid', title: 'Choose your service', text: 'Browse the service menu, add your car and pick what it needs. No account required.' },
  { icon: 'bi-calendar2-week', title: 'Pick a branch and a time', text: 'Drop the car at your nearest branch, or ask us to pick it up from home or the office.' },
  { icon: 'bi-clipboard2-check', title: 'Approve the estimate online', text: 'After the inspection you get the estimate by link and approve or decline each line.' },
  { icon: 'bi-geo-fill', title: 'Follow it to collection', text: 'Status updates by SMS and WhatsApp until your car is ready for collection.' },
];

export default function HowItWorks() {
  return (
    <section className="pb-section pb-section-gray">
      <div className="container">
        <div className="pb-section-head text-center">
          <SectionTitle SubTitle="How it works" Title="Car service, without the guesswork" />
        </div>
        <div className="pb-how-grid">
          {STEPS.map((s, i) => (
            <div key={s.title} className="pb-how">
              <span className="pb-how-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="pb-how-icon"><i className={`bi ${s.icon}`}></i></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="pb-center-actions">
          <Link href="/services" className="cs_btn cs_style_1"><span>Book a service</span><i className="bi bi-arrow-right"></i></Link>
          <a href={SITE.portalUrl} target="_blank" rel="noopener noreferrer" className="pb-btn-outline"><i className="bi bi-person-circle"></i> Track my car</a>
        </div>
      </div>
    </section>
  );
}
