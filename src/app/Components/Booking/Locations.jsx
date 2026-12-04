"use client"
import Link from 'next/link';
import { useState } from 'react';
import { BRANCHES, HOURS, SITE, mapsEmbedUrl, mapsSearchUrl } from '@/app/Data/site';
import { SERVICE_CATEGORIES } from '@/app/Data/serviceMenu';

/* Branch finder: filter by emirate, see the map, hours and directions. */
export default function Locations() {
  const emirates = ['All', ...new Set(BRANCHES.map((b) => b.emirate))];
  const [emirate, setEmirate] = useState('All');
  const list = BRANCHES.filter((b) => emirate === 'All' || b.emirate === emirate);
  const [selectedId, setSelectedId] = useState(BRANCHES[0].id);
  const selected = BRANCHES.find((b) => b.id === selectedId) || list[0];

  return (
    <section className="pb-section">
      <div className="container">
        <div className="pb-section-head">
          <h2 className="cs_section_title cs_fs_40 mb-2">Find your nearest branch</h2>
          <p>Pioneer services cars in {BRANCHES.map((b) => b.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Every branch covers the full service menu.</p>
        </div>
        <div className="pb-chip-row mb-4" role="tablist" aria-label="Emirate">
          {emirates.map((e) => (
            <button type="button" key={e} role="tab" aria-selected={emirate === e} className={`pb-chip ${emirate === e ? 'is-active' : ''}`}
              onClick={() => { setEmirate(e); const first = BRANCHES.find((b) => e === 'All' || b.emirate === e); if (first) setSelectedId(first.id); }}>
              {e === 'All' ? 'All locations' : e}
            </button>
          ))}
        </div>
        <div className="pb-locations">
          <ul className="pb-branch-list">
            {list.map((b, i) => (
              <li key={b.id}>
                <button type="button" className={`pb-branch ${selected?.id === b.id ? 'is-active' : ''}`} onClick={() => setSelectedId(b.id)}>
                  <span className="pb-branch-letter">{String.fromCharCode(65 + i)}</span>
                  <span>
                    <strong>{b.name}</strong>
                    <small>{b.emirate}, UAE</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {selected && (
            <div className="pb-branch-detail pb-card">
              <div className="pb-map">
                <iframe title={`Map of ${selected.name}`} src={mapsEmbedUrl(selected)} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
              <div className="pb-branch-info">
                <h3>{SITE.name} - {selected.name}</h3>
                <ul className="pb-info-list">
                  <li><i className="bi bi-telephone-fill"></i> <a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>
                  <li><i className="bi bi-envelope-fill"></i> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                  {HOURS.map((h) => <li key={h.days}><i className="bi bi-clock-fill"></i> {h.days}: {h.time}</li>)}
                </ul>
                <div className="pb-branch-actions">
                  <a href={mapsSearchUrl(selected)} target="_blank" rel="noopener noreferrer" className="pb-btn-outline"><i className="bi bi-sign-turn-right"></i> Directions</a>
                  <Link href="/services" className="cs_btn cs_style_1"><span>Book at this branch</span><i className="bi bi-arrow-right"></i></Link>
                </div>
                <p className="pb-label mt-3 mb-2">Services at this branch</p>
                <div className="pb-tag-row">
                  {SERVICE_CATEGORIES.map((c) => <Link key={c.slug} href={`/services/${c.slug}`} className="pb-tag">{c.title}</Link>)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
