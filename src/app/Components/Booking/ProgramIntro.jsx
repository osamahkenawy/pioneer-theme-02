import Image from 'next/image';
import SectionTitle from '../Common/SectionTitle';
import LeadForm from './LeadForm';

/* Programme page opening: tagline, intro and photo beside the request form. */
export default function ProgramIntro({ subTitle, title, intro, points = [], img, kind }) {
  return (
    <section className="pb-section">
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-6">
            <SectionTitle SubTitle={subTitle} Title={title} />
            <p className="pb-lead-text">{intro}</p>
            {points.length > 0 && (
              <ul className="pb-ticks">
                {points.map((p) => <li key={p}><i className="bi bi-check-circle-fill"></i>{p}</li>)}
              </ul>
            )}
            {img && (
              <div className="pb-program-img">
                <Image src={img} alt="" fill sizes="(max-width: 992px) 100vw, 50vw" />
              </div>
            )}
          </div>
          <div className="col-lg-6" id="quote">
            <LeadForm kind={kind} />
          </div>
        </div>
      </div>
    </section>
  );
}
