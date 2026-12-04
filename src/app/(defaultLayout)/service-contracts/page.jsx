import Link from 'next/link';
import BreadCumb from '@/app/Components/Common/BreadCumb';
import SectionTitle from '@/app/Components/Common/SectionTitle';
import ProgramIntro from '@/app/Components/Booking/ProgramIntro';
import IconGrid from '@/app/Components/Booking/IconGrid';
import Steps from '@/app/Components/Booking/Steps';
import { PLANS, PLAN_FEATURES, PLAN_STEPS, CONTRACT_WHY } from '@/app/Data/plans';

export const metadata = { title: 'Service Contract', description: 'Fixed-price maintenance contracts for one, two or three years, priced for your car.' };

export default function ServiceContractsPage() {
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Service Contract" />
      <ProgramIntro
        kind="contract"
        subTitle="Maintenance contracts"
        title="Service your car for years at today's price"
        intro="Pay once for your car's scheduled servicing and lock today's price for the whole term. Every contract is priced for your car's make, model, year and mileage."
        points={['Manufacturer-schedule servicing', 'Petrol, diesel, hybrid and electric cars', 'Instalment options on request']}
        img="/assets/img/pioneer/tech-engine.webp"
      />
      <IconGrid gray subTitle="Why a contract" title="Why choose a Pioneer service contract?" items={CONTRACT_WHY} cols={4} />

      <section className="pb-section">
        <div className="container">
          <div className="pb-section-head text-center">
            <SectionTitle SubTitle="Plans" Title="Choose the plan that fits your driving" />
          </div>
          <div className="pb-plan-grid">
            {PLANS.map((p) => (
              <div key={p.id} className={`pb-plan ${p.highlight ? 'is-highlight' : ''}`}>
                {p.highlight && <span className="pb-badge pb-badge-accent">Most chosen</span>}
                <h3>{p.name}</h3>
                <p className="pb-plan-term">{p.term}</p>
                <ul>
                  {PLAN_FEATURES.map((f) => (
                    <li key={f.label} className={f.plans.includes(p.id) ? '' : 'is-off'}>
                      <i className={`bi ${f.plans.includes(p.id) ? 'bi-check-circle-fill' : 'bi-dash-circle'}`}></i>{f.label}
                    </li>
                  ))}
                </ul>
                <a href="#quote" className={p.highlight ? 'cs_btn cs_style_1 justify-content-center' : 'pb-btn-outline justify-content-center'}><span>Get my price</span></a>
              </div>
            ))}
          </div>
          <p className="pb-note text-center"><i className="bi bi-info-circle"></i> Running company vehicles? See <Link href="/fleet-management">Fleet Management</Link>.</p>
        </div>
      </section>
      <Steps subTitle="How it works" title="How does a service contract work?" steps={PLAN_STEPS} />
    </div>
  );
}
