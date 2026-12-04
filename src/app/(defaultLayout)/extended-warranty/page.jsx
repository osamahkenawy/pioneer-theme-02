import BreadCumb from '@/app/Components/Common/BreadCumb';
import SectionTitle from '@/app/Components/Common/SectionTitle';
import ProgramIntro from '@/app/Components/Booking/ProgramIntro';
import IconGrid from '@/app/Components/Booking/IconGrid';
import { WARRANTY_WHY, WARRANTY_AUDIENCE, WARRANTY_TIERS, WARRANTY_COVERED } from '@/app/Data/plans';

export const metadata = { title: 'Extended Warranty', description: 'Cover for major repairs after the factory warranty ends, for petrol, hybrid and electric cars.' };

export default function ExtendedWarrantyPage() {
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Extended Warranty" />
      <ProgramIntro
        kind="warranty"
        subTitle="Extended warranty"
        title="Drive on with confidence after the factory warranty"
        intro="Cover against the cost of major mechanical and electrical failures, for petrol, diesel, hybrid, plug-in hybrid and electric cars. Tell us about your car and we send the options."
        img="/assets/img/pioneer/customer-lounge.webp"
      />
      <IconGrid gray subTitle="Why extended warranty" title="Why choose Pioneer extended warranty?" items={WARRANTY_WHY} />
      <IconGrid subTitle="Who it is for" title="Protection for new and used cars" items={WARRANTY_AUDIENCE} />

      <section className="pb-section pb-section-gray">
        <div className="container">
          <div className="pb-section-head text-center">
            <SectionTitle SubTitle="Cover levels" Title="Warranty plans that fit your car" />
            <p>Each level includes everything in the level before it.</p>
          </div>
          <div className="pb-tier-grid">
            {WARRANTY_TIERS.map((t, i) => (
              <div key={t.id} className={`pb-tier ${t.highlight ? 'is-highlight' : ''}`}>
                <span className="pb-how-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <a href="#quote" className="pb-link">Get a quote <i className="bi bi-arrow-right"></i></a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <IconGrid subTitle="What is covered" title="Parts and systems covered" items={WARRANTY_COVERED} cols={6} />
    </div>
  );
}
