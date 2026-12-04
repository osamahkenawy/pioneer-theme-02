import Link from 'next/link';
import { SERVICE_CATEGORIES } from '@/app/Data/serviceMenu';
import SectionTitle from '../Common/SectionTitle';

/* "Choose a service": every category of the online service menu. */
export default function ServiceCategoryGrid({ withTitle = true }) {
  return (
    <section className="pb-section">
      <div className="container">
        {withTitle && (
          <div className="pb-section-head">
            <SectionTitle SubTitle="Online service menu" Title="Choose a service" />
            <p>Book in a few minutes: pick a service, add your car, choose a branch and a time.</p>
          </div>
        )}
        <div className="pb-cat-grid">
          {SERVICE_CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/services/${c.slug}`} className="pb-cat-card">
              <span className="pb-cat-icon"><i className={`bi ${c.icon}`}></i></span>
              <span className="pb-cat-text">
                <strong>{c.title}</strong>
                <small>{c.packages.length} package{c.packages.length > 1 ? 's' : ''}</small>
              </span>
              <i className="bi bi-arrow-right pb-cat-arrow"></i>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
