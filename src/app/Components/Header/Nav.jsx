import Link from 'next/link';
import DropDown from './DropDown';
import { SERVICE_CATEGORIES } from '@/app/Data/serviceMenu';

const PLANS = [
  { href: '/service-contracts', label: 'Service Contract' },
  { href: '/extended-warranty', label: 'Extended Warranty' },
  { href: '/fleet-management', label: 'Fleet Management' },
];

export default function Nav({ setMobileToggle }) {
  const close = () => setMobileToggle(false);
  return (
    <ul className="cs_nav_list">
      <li>
        <Link href="/" onClick={close}>Home</Link>
      </li>
      <li className="menu-item-has-children pb-nav-services">
        <Link href="/services" onClick={close}>Services</Link>
        <DropDown>
          <ul>
            {SERVICE_CATEGORIES.map((c) => (
              <li key={c.slug}><Link href={`/services/${c.slug}`} onClick={close}>{c.title}</Link></li>
            ))}
          </ul>
        </DropDown>
      </li>
      <li className="menu-item-has-children">
        <Link href="/service-contracts" onClick={close}>Plans</Link>
        <DropDown>
          <ul>
            {PLANS.map((p) => <li key={p.href}><Link href={p.href} onClick={close}>{p.label}</Link></li>)}
          </ul>
        </DropDown>
      </li>
      <li>
        <Link href="/offers" onClick={close}>Offers</Link>
      </li>
      <li>
        <Link href="/locations" onClick={close}>Locations</Link>
      </li>
      <li>
        <Link href="/about" onClick={close}>About Us</Link>
      </li>
      <li>
        <Link href="/contact" onClick={close}>Contact</Link>
      </li>
    </ul>
  );
}
