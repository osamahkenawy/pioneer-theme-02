"use client"
import Link from 'next/link';
import { useState } from 'react';
import { SERVICE_CATEGORIES, findCategory } from '@/app/Data/serviceMenu';
import CarBar from './CarBar';
import PackageCard from './PackageCard';

/* One category of the service menu: tabs to the others, the car, its packages. */
export default function ServiceMenu({ slug }) {
  const category = findCategory(slug);
  const [openFaq, setOpenFaq] = useState(0);
  if (!category) return null;

  return (
    <section className="pb-section">
      <div className="container">
        <p className="pb-label mb-2">Browse other services</p>
        <nav className="pb-cat-tabs" aria-label="Service categories">
          {SERVICE_CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/services/${c.slug}`} className={c.slug === slug ? 'is-active' : ''}>
              <i className={`bi ${c.icon}`}></i> {c.title}
            </Link>
          ))}
        </nav>

        <CarBar />

        <div className="pb-cat-intro">
          <h2 className="cs_section_title cs_fs_40 mb-0">{category.title}</h2>
          <p>{category.summary}</p>
        </div>

        <div className="pb-package-grid">
          {category.packages.map((p) => <PackageCard key={p.id} pkg={p} category={category} />)}
        </div>

        <p className="pb-note">
          <i className="bi bi-info-circle"></i> Times are a guide. After the inspection your service advisor sends an estimate
          for your car, and no work starts until you approve it.
        </p>

        <div className="pb-know">
          <div className="pb-know-text">
            <h3>Good to know</h3>
            <p>{category.about}</p>
          </div>
          <div className="pb-faq pb-faq-tight">
            <h3>Frequently asked questions</h3>
            {category.faqs.map((f, i) => (
              <div key={f.q} className={`pb-faq-item ${openFaq === i ? 'is-open' : ''}`}>
                <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  {f.q}<i className="bi bi-plus-lg"></i>
                </button>
                <div className="pb-faq-a" hidden={openFaq !== i}><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
