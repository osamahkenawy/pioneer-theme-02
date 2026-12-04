"use client"
import { useState } from 'react';
import { useBooking } from './BookingContext';
import { formatAed } from '@/app/Data/serviceMenu';

const SHOWN = 4;

export default function PackageCard({ pkg, category }) {
  const { ready, car, inCart, requestAdd, removeFromCart } = useBooking();
  const [expanded, setExpanded] = useState(false);
  const added = ready && inCart(pkg.id);
  const list = expanded ? pkg.includes : pkg.includes.slice(0, SHOWN);
  const more = pkg.includes.length - SHOWN;
  const saving = pkg.price != null && pkg.was ? Math.round((1 - pkg.price / pkg.was) * 100) : 0;

  return (
    <article className={`pb-package ${added ? 'is-added' : ''}`}>
      <div className="pb-package-top">
        <div className="pb-package-badges">
          {pkg.recommended && <span className="pb-badge pb-badge-accent">Recommended</span>}
          {saving > 0 && <span className="pb-badge pb-badge-hot">{saving}% off</span>}
        </div>
        <h3 className="pb-package-title">{pkg.title}</h3>
        {pkg.warranty && <p className="pb-package-warranty"><i className="bi bi-shield-check"></i> {pkg.warranty}</p>}
        <div className="pb-package-meta">
          {pkg.interval && <span><i className="bi bi-arrow-repeat"></i> {pkg.interval}</span>}
          {pkg.duration && <span><i className="bi bi-clock"></i> {pkg.duration}</span>}
        </div>
      </div>

      <ul className="pb-package-list">
        {list.map((item) => <li key={item}><i className="bi bi-check2"></i>{item}</li>)}
      </ul>
      {more > 0 && (
        <button type="button" className="pb-link pb-more" onClick={() => setExpanded((v) => !v)}>
          {expanded ? 'Show less' : `+ ${more} more`}
        </button>
      )}

      <div className="pb-package-foot">
        <div className="pb-price">
          {pkg.price != null ? (
            <>
              {pkg.was && <del>{formatAed(pkg.was)}</del>}
              <strong>{formatAed(pkg.price)}</strong>
            </>
          ) : (
            <>
              <small>Price</small>
              <strong className="pb-price-quote">After inspection</strong>
            </>
          )}
        </div>
        {added ? (
          <button type="button" className="pb-add is-added" onClick={() => removeFromCart(pkg.id)} title="Remove from cart">
            <i className="bi bi-cart-check-fill"></i> Added
          </button>
        ) : (
          <button
            type="button" className="pb-add"
            onClick={() => requestAdd({ ...pkg, categoryTitle: category?.title || pkg.categoryTitle })}
          >
            {ready && !car ? <><i className="bi bi-car-front"></i> Add your car to continue</> : <><i className="bi bi-cart-plus"></i> Add this service</>}
          </button>
        )}
      </div>
    </article>
  );
}
