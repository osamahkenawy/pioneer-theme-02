import BreadCumb from '../Common/BreadCumb';
import { LEGAL, LEGAL_UPDATED } from '@/app/Data/legal';

export default function LegalPage({ doc }) {
  const d = LEGAL[doc];
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title={d.title} />
      <section className="pb-section">
        <div className="container">
          <article className="pb-legal">
            <p className="pb-fine">Last updated {LEGAL_UPDATED}</p>
            {d.sections.map(([h, t]) => (
              <section key={h}><h2>{h}</h2><p>{t}</p></section>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}
