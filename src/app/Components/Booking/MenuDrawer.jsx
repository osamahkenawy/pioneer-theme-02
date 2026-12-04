"use client"
/* Full-screen menu (as on the reference site): every service, the programmes,
   the company pages, then contact, social and legal links. */
import Link from 'next/link';
import { useEffect } from 'react';
import { SERVICE_CATEGORIES } from '@/app/Data/serviceMenu';
import { SITE, SOCIAL } from '@/app/Data/site';

const PROGRAMMES = [
  { href: '/extended-warranty', label: 'Extended Warranty' },
  { href: '/fleet-management', label: 'Fleet Management' },
  { href: '/service-contracts', label: 'Service Contract' },
];
const COMPANY = [
  { href: '/about', label: 'About us' },
  { href: '/blog', label: 'Blog' },
  { href: '/offers', label: 'Offers' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/locations', label: 'Pioneer Locations', accent: true },
];

export default function MenuDrawer({ open, onClose }) {
  useEffect(() => {
    document.body.classList.toggle('pb-no-scroll', open);
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('pb-no-scroll'); };
  }, [open, onClose]);

  return (
    <div className={`pb-drawer-wrap pb-menu-wrap ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="pb-drawer-backdrop" onClick={onClose}></div>
      <aside className="pb-menu" role="dialog" aria-modal="true" aria-label="Menu">
        <button type="button" className="pb-menu-close" onClick={onClose} aria-label="Close menu"><i className="bi bi-x-lg"></i></button>
        <nav className="pb-menu-nav">
          <ul className="pb-menu-list pb-menu-services">
            {SERVICE_CATEGORIES.map((c) => (
              <li key={c.slug}><Link href={`/services/${c.slug}`} onClick={onClose}>{c.title}</Link></li>
            ))}
          </ul>
          <hr />
          <ul className="pb-menu-list">
            {PROGRAMMES.map((l) => <li key={l.href}><Link href={l.href} onClick={onClose}>{l.label}</Link></li>)}
          </ul>
          <hr />
          <ul className="pb-menu-list">
            {COMPANY.map((l) => <li key={l.href}><Link href={l.href} onClick={onClose} className={l.accent ? 'cs_accent_color' : ''}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <div className="pb-menu-foot">
          <div>
            <a href={`tel:${SITE.phone}`} className="pb-menu-phone">{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <span>{SITE.address}</span>
          </div>
          <div className="pb-menu-foot-right">
            <small>Follow us</small>
            <div className="pb-menu-social">
              {SOCIAL.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
            </div>
            <div className="pb-menu-legal">
              <Link href="/terms" onClick={onClose}>Terms of service</Link>
              <Link href="/privacy" onClick={onClose}>Privacy</Link>
              <Link href="/cookie-policy" onClick={onClose}>Cookie policy</Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
