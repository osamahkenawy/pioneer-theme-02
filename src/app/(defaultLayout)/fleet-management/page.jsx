import BreadCumb from '@/app/Components/Common/BreadCumb';
import SectionTitle from '@/app/Components/Common/SectionTitle';
import ProgramIntro from '@/app/Components/Booking/ProgramIntro';
import IconGrid from '@/app/Components/Booking/IconGrid';
import Steps from '@/app/Components/Booking/Steps';
import { FUEL_TYPES } from '@/app/Data/site';
import { FLEET_WHY, FLEET_AUDIENCE, FLEET_PACKAGES, FLEET_SERVICE_GROUPS, FLEET_STEPS } from '@/app/Data/plans';

export const metadata = { title: 'Fleet Management', description: 'Maintenance contracts for company fleets: scheduled servicing, on-account billing and online approvals.' };

export default function FleetManagementPage() {
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Fleet Management" />
      <ProgramIntro
        kind="fleet"
        subTitle="Fleet maintenance"
        title="Keep every company vehicle on the road"
        intro="Annual maintenance contracts, lump-sum packages or pay-as-you-go rates for passenger and commercial fleets. Pioneer already looks after corporate fleets across the UAE."
        points={['One account advisor for the whole fleet', 'Estimates approved online, line by line', 'On-account billing and fleet reports']}
        img="/assets/img/pioneer/workshop-floor.webp"
      />
      <IconGrid gray subTitle="Why Pioneer" title="Why fleets choose Pioneer" items={FLEET_WHY} cols={5} />
      <IconGrid subTitle="Who we work with" title="Built for organisations that run vehicles" items={FLEET_AUDIENCE} />

      <section className="pb-section pb-section-gray">
        <div className="container">
          <div className="pb-section-head text-center">
            <SectionTitle SubTitle="Packages" Title="Maintenance packages that fit your fleet" />
          </div>
          <div className="pb-plan-grid">
            {FLEET_PACKAGES.map((p, i) => (
              <div key={p.title} className={`pb-plan ${i === 0 ? 'is-highlight' : ''}`}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a href="#quote" className={i === 0 ? 'cs_btn cs_style_1 justify-content-center' : 'pb-btn-outline justify-content-center'}><span>Get a proposal</span></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-section">
        <div className="container">
          <div className="pb-section-head text-center">
            <SectionTitle SubTitle="Coverage" Title="Every vehicle. Every powertrain. Every service." />
            <p>Cars, pick-ups, vans, buses and light trucks.</p>
          </div>
          <div className="pb-chip-row justify-content-center mb-4">
            {FUEL_TYPES.map((f) => <span key={f.key} className="pb-chip pb-chip-static"><i className={`bi ${f.icon}`}></i> {f.label}</span>)}
          </div>
          <div className="pb-tag-row justify-content-center">
            {FLEET_SERVICE_GROUPS.map((g) => <span key={g} className="pb-tag pb-tag-lg"><i className="bi bi-check2"></i> {g}</span>)}
          </div>
        </div>
      </section>
      <Steps subTitle="How it works" title="How fleet maintenance works" steps={FLEET_STEPS} />
    </div>
  );
}
