import Image from 'next/image';
import SectionTitle from '../Common/SectionTitle';
import { BRANCHES } from '@/app/Data/site';
import { SERVICE_CATEGORIES } from '@/app/Data/serviceMenu';
import { CAR_MAKES } from '@/app/Data/carCatalog';

const LAYERS = [
  { no: '01', title: 'Ownership and protection', text: 'Service contracts, extended warranty and fleet agreements that plan the years ahead.' },
  { no: '02', title: 'Care and finish', text: 'Detailing, polishing, paint and glass that keep the car looking its best.' },
  { no: '03', title: 'Mechanical foundation', text: 'Scheduled servicing to full overhauls, with the parts you choose: genuine, after-market or used.' },
];

/* "The 360 circle": three layers of care, then the key figures. */
export default function Circle360() {
  const stats = [
    { value: `${BRANCHES.length}`, label: 'Branches across the UAE' },
    { value: `${SERVICE_CATEGORIES.length}`, label: 'Service categories' },
    { value: `${CAR_MAKES.length}+`, label: 'Car makes serviced' },
    { value: '100%', label: 'Estimates approved by you' },
  ];
  return (
    <section className="pb-section pb-circle">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5">
            <div className="pb-circle-img">
              <Image src="/assets/img/pioneer/advisors.webp" alt="Pioneer technicians at work" fill sizes="(max-width: 992px) 100vw, 40vw" />
              <span className="pb-circle-badge">360°</span>
            </div>
          </div>
          <div className="col-lg-7">
            <SectionTitle SubTitle="The Pioneer 360" Title="Complete care, in three layers" />
            <div className="pb-layers">
              {LAYERS.map((l) => (
                <div key={l.no} className="pb-layer">
                  <span className="pb-how-no">{l.no}</span>
                  <div><h3>{l.title}</h3><p>{l.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pb-stats">
          {stats.map((s) => (
            <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
