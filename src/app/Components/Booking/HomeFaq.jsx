"use client"
import { useState } from 'react';
import { HOME_FAQ } from '@/app/Data/homeFaq';
import SectionTitle from '../Common/SectionTitle';

export default function HomeFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="pb-section pb-section-gray">
      <div className="container">
        <div className="pb-section-head text-center">
          <SectionTitle SubTitle="FAQ" Title="Frequently asked questions" />
        </div>
        <div className="pb-faq">
          {HOME_FAQ.map((f, i) => (
            <div key={f.q} className={`pb-faq-item ${open === i ? 'is-open' : ''}`}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}<i className="bi bi-plus-lg"></i>
              </button>
              <div className="pb-faq-a" hidden={open !== i}><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
