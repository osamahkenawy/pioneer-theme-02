/*
 * One place for the details the booking features use: contact, branches,
 * opening hours and the workshop system the website sends bookings to.
 *
 * TO CONFIRM WITH PIONEER before going live:
 *   - whatsapp: the WhatsApp Business number (digits only, country code first,
 *     e.g. 9715XXXXXXXX). Empty = the floating button calls 80077799 instead.
 *   - hours / bookingDays / slots: the real opening hours per branch.
 *   - branches: street addresses (only the city is known today).
 */

export const SITE = {
  name: 'Pioneer Car Service Center',
  phone: '80077799',
  email: 'info@pioneeruae.com',
  address: 'Sharjah, Dubai, Abu Dhabi, Al Ain - UAE',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '',

  // The workshop system (car-workshop-backend). Bookings and quote requests
  // land there as enquiries + a work order (POST /api/public/enquiries).
  apiBase: process.env.NEXT_PUBLIC_WORKSHOP_API || 'https://workshop.pioneeruae.com/api',
  // Customer portal of the workshop system: estimates, status, invoices.
  portalUrl: process.env.NEXT_PUBLIC_CUSTOMER_PORTAL || 'https://workshop.pioneeruae.com/customer',
};

// From the Pioneer website's footer (pioneeruae.com).
export const SOCIAL = [
  { label: 'Facebook', icon: 'bi-facebook', href: 'https://www.facebook.com/PioneerCare/' },
  { label: 'Instagram', icon: 'bi-instagram', href: 'https://www.instagram.com/pioneercaremn/' },
];

// Shown in the footer and on the Locations page.
export const HOURS = [
  { days: 'Monday - Saturday', time: '8:00 AM - 6:00 PM' },
  { days: 'Sunday', time: 'Closed' },
];

// Booking calendar: days of the week we take bookings (0 = Sunday) and the
// time slots offered on those days.
export const BOOKING_DAYS = [1, 2, 3, 4, 5, 6];
export const SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
export const BOOKING_WINDOW_DAYS = 21;

// emirate: the value the workshop system stores (one of the seven emirates).
export const BRANCHES = [
  { id: 'abu-dhabi', name: 'Abu Dhabi', emirate: 'Abu Dhabi', city: 'Abu Dhabi' },
  { id: 'dubai', name: 'Dubai', emirate: 'Dubai', city: 'Dubai' },
  { id: 'sharjah', name: 'Sharjah', emirate: 'Sharjah', city: 'Sharjah' },
  { id: 'al-ain', name: 'Al Ain', emirate: 'Abu Dhabi', city: 'Al Ain' },
];

export const mapsSearchUrl = (b) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.name} ${b.city} UAE`)}`;
export const mapsEmbedUrl = (b) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(`${SITE.name} ${b.city} UAE`)}&z=12&output=embed`;

export const whatsappUrl = (text = '') =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : null;

// The workshop system's parts categories (the customer may accept any mix).
export const PARTS_OPTIONS = [
  { key: 'genuine', label: 'Genuine (OEM)' },
  { key: 'after_market', label: 'After-market' },
  { key: 'used', label: 'Used' },
];

export const FUEL_TYPES = [
  { key: 'petrol', label: 'Petrol', icon: 'bi-fuel-pump' },
  { key: 'diesel', label: 'Diesel', icon: 'bi-fuel-pump-diesel' },
  { key: 'hybrid', label: 'Hybrid', icon: 'bi-battery-half' },
  { key: 'plugin_hybrid', label: 'Plug-in hybrid', icon: 'bi-plug' },
  { key: 'electric', label: 'Electric', icon: 'bi-lightning-charge' },
];
