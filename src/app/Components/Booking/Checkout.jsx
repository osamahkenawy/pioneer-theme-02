"use client"
/*
 * Checkout: car, services, where, when, contact details. Sends one request
 * to the workshop system, which opens the enquiry and its work order and
 * tells the service advisors. The advisor calls back to confirm the slot.
 */
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useBooking, carLabel } from './BookingContext';
import { cartTotals } from './cartTotals';
import { submitEnquiry, newReference } from './api';
import {
  SITE, BRANCHES, BOOKING_DAYS, SLOTS, BOOKING_WINDOW_DAYS, PARTS_OPTIONS, FUEL_TYPES, whatsappUrl,
} from '@/app/Data/site';
import { formatAed } from '@/app/Data/serviceMenu';

const EMIRATES = ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];
const pad = (n) => String(n).padStart(2, '0');
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function bookableDays() {
  const out = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  for (let i = 0; i < BOOKING_WINDOW_DAYS; i++) {
    const day = new Date(d);
    day.setDate(d.getDate() + i);
    if (BOOKING_DAYS.includes(day.getDay())) out.push(day);
  }
  return out;
}

// UAE numbers typed as 050…, 50…, 00971…, +971…; anything else kept as typed.
function normalisePhone(raw) {
  const s = String(raw || '').replace(/[\s\-()]/g, '');
  if (!s) return '';
  if (s.startsWith('+')) return s;
  if (s.startsWith('00')) return `+${s.slice(2)}`;
  if (s.startsWith('971')) return `+${s}`;
  if (s.startsWith('0')) return `+971${s.slice(1)}`;
  return `+971${s}`;
}

export default function Checkout() {
  const { ready, car, cart, removeFromCart, clearCart, openCarPicker } = useBooking();
  const days = useMemo(bookableDays, []);
  const [form, setForm] = useState({
    plate: '', mode: 'branch', branch: '', pickupEmirate: 'Dubai', pickupAddress: '',
    date: '', time: '', name: '', phone: '', email: '', parts: [], notes: '', consent: false, website: '',
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState(null);
  const [done, setDone] = useState(null);
  const [reference] = useState(() => newReference('WEB'));

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const toggleParts = (key) => set('parts', form.parts.includes(key) ? form.parts.filter((p) => p !== key) : [...form.parts, key]);

  const totals = cartTotals(cart);
  const branch = BRANCHES.find((b) => b.id === form.branch);
  const fuel = FUEL_TYPES.find((f) => f.key === car?.fuel)?.label;
  const now = new Date();
  const slotPassed = (t) => form.date === isoDate(now) && Number(t.slice(0, 2)) <= now.getHours();

  const validate = () => {
    const e = {};
    if (!car?.make || !car?.model) e.car = 'Select your car.';
    if (!cart.length && !form.notes.trim()) e.notes = 'Add a service from the menu, or tell us what your car needs.';
    if (form.mode === 'branch' && !branch) e.branch = 'Choose a branch.';
    if (form.mode === 'pickup' && !form.pickupAddress.trim()) e.pickupAddress = 'Where should we collect the car?';
    if (!form.date) e.date = 'Choose a day.';
    if (!form.time) e.time = 'Choose a time.';
    if (!form.name.trim()) e.name = 'Your name is required.';
    const phone = normalisePhone(form.phone);
    if (!phone) e.phone = 'Your mobile number is required.';
    else if (!/^\+\d{9,15}$/.test(phone)) e.phone = 'That number does not look right.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'That e-mail does not look right.';
    if (!form.consent) e.consent = 'Please accept so we can contact you about this booking.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setFailure(null);
    if (!validate()) {
      setTimeout(() => document.querySelector('.pb-field-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
      return;
    }
    const where = form.mode === 'branch'
      ? `Branch: ${branch.name}`
      : `Pick-up and drop-off requested from: ${form.pickupAddress.trim()} (${form.pickupEmirate})`;
    const serviceLine = cart.length ? cart.map((i) => i.title).join('; ') : 'Not sure - see notes';
    const notes = [
      'Online booking from the website.',
      `Services: ${cart.length ? cart.map((i) => `${i.title} (${i.categoryTitle})`).join('; ') : 'none selected'}`,
      `Preferred slot: ${form.date} ${form.time}`,
      where,
      `Car: ${carLabel(car)}${fuel ? `, ${fuel}` : ''}${form.plate.trim() ? `, plate ${form.plate.trim()}` : ''}`,
      form.notes.trim() ? `Customer note: ${form.notes.trim()}` : null,
    ].filter(Boolean).join('\n');

    setSending(true);
    const res = await submitEnquiry({
      customerName: form.name.trim(),
      phone: normalisePhone(form.phone),
      email: form.email.trim() || undefined,
      service: serviceLine.slice(0, 190),
      notes,
      branch: form.mode === 'branch' ? branch.name : `Pick-up and drop-off (${form.pickupEmirate})`,
      preferredDate: form.date,
      vehicle: { make: car.make, model: car.model, year: car.year || undefined, plateNumber: form.plate.trim() || undefined },
      emirate: form.mode === 'branch' ? branch.emirate : form.pickupEmirate,
      partsPreference: form.parts.length ? form.parts : undefined,
      source: 'Website booking',
      reference,
      website: form.website,
    });
    setSending(false);
    if (res.ok) {
      setDone({
        number: res.data.enquiryNumber || reference,
        when: `${new Date(`${form.date}T00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${form.time}`,
        where: form.mode === 'branch' ? `${branch.name} branch` : `Pick-up from ${form.pickupEmirate}`,
        items: cart.map((i) => i.title),
        car: carLabel(car),
      });
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setFailure(res);
    }
  };

  if (done) {
    const wa = whatsappUrl(`Hello Pioneer, about my booking ${done.number}.`);
    return (
      <section className="pb-section">
        <div className="container">
          <div className="pb-done">
            <span className="pb-done-icon"><i className="bi bi-check-lg"></i></span>
            <h2 className="cs_fs_40">Booking request received</h2>
            <p>Your reference is <strong>{done.number}</strong>. A service advisor will call you shortly to confirm the time.</p>
            <dl className="pb-done-list">
              <div><dt>Car</dt><dd>{done.car}</dd></div>
              <div><dt>When</dt><dd>{done.when}</dd></div>
              <div><dt>Where</dt><dd>{done.where}</dd></div>
              {done.items.length > 0 && <div><dt>Services</dt><dd>{done.items.join(', ')}</dd></div>}
            </dl>
            <ol className="pb-done-next">
              <li>We call you to confirm the slot{done.where.startsWith('Pick') ? ' and the pick-up' : ''}.</li>
              <li>After the inspection you receive the estimate by link: approve or decline each line.</li>
              <li>Follow your car&apos;s status by SMS / WhatsApp link or in the customer portal.</li>
            </ol>
            <div className="pb-done-actions">
              <a href={SITE.portalUrl} className="cs_btn cs_style_1" target="_blank" rel="noopener noreferrer"><span>Customer portal</span><i className="bi bi-box-arrow-up-right"></i></a>
              {wa && <a href={wa} className="pb-btn-outline" target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp"></i> WhatsApp us</a>}
              <Link href="/" className="pb-btn-outline">Back to home</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pb-section">
      <div className="container">
        <form className="pb-checkout" onSubmit={submit} noValidate>
          <div className="pb-checkout-main">

            <fieldset className="pb-card">
              <legend><span className="pb-step-no">1</span> Your car</legend>
              <div className="pb-cart-car">
                <i className="bi bi-car-front-fill"></i>
                <div>
                  {ready && car ? (<><strong>{carLabel(car)}</strong><small>{fuel}</small></>) : (<><strong>No car selected</strong><small>Make, model, year and fuel type</small></>)}
                </div>
                <button type="button" className="pb-btn-outline" onClick={openCarPicker}>{car ? 'Change' : 'Select your car'}</button>
              </div>
              {errors.car && <p className="pb-field-error">{errors.car}</p>}
              <div className="pb-field pb-field-half">
                <label htmlFor="pb-plate">Plate number <small>(optional)</small></label>
                <input id="pb-plate" value={form.plate} onChange={(e) => set('plate', e.target.value)} placeholder="e.g. Dubai A 12345" maxLength={30} />
              </div>
            </fieldset>

            <fieldset className="pb-card">
              <legend><span className="pb-step-no">2</span> Where</legend>
              <div className="pb-toggle">
                <button type="button" className={form.mode === 'branch' ? 'is-active' : ''} onClick={() => set('mode', 'branch')}>
                  <i className="bi bi-shop"></i> I&apos;ll bring it to a branch
                </button>
                <button type="button" className={form.mode === 'pickup' ? 'is-active' : ''} onClick={() => set('mode', 'pickup')}>
                  <i className="bi bi-truck"></i> Pick up &amp; drop off
                </button>
              </div>
              {form.mode === 'branch' ? (
                <>
                  <div className="pb-chip-row">
                    {BRANCHES.map((b) => (
                      <button type="button" key={b.id} className={`pb-chip pb-chip-lg ${form.branch === b.id ? 'is-active' : ''}`} onClick={() => set('branch', b.id)}>
                        <i className="bi bi-geo-alt"></i> {b.name}
                      </button>
                    ))}
                  </div>
                  {errors.branch && <p className="pb-field-error">{errors.branch}</p>}
                </>
              ) : (
                <div className="row g-3">
                  <div className="col-md-4 pb-field">
                    <label htmlFor="pb-pe">Emirate</label>
                    <select id="pb-pe" value={form.pickupEmirate} onChange={(e) => set('pickupEmirate', e.target.value)}>
                      {EMIRATES.map((em) => <option key={em}>{em}</option>)}
                    </select>
                  </div>
                  <div className="col-md-8 pb-field">
                    <label htmlFor="pb-pa">Pick-up address</label>
                    <input id="pb-pa" value={form.pickupAddress} onChange={(e) => set('pickupAddress', e.target.value)} placeholder="Area, street, building or villa" />
                    {errors.pickupAddress && <p className="pb-field-error">{errors.pickupAddress}</p>}
                  </div>
                  <p className="pb-fine col-12 mb-0">Pick-up and drop-off depend on your area and the day; your advisor confirms it when they call.</p>
                </div>
              )}
            </fieldset>

            <fieldset className="pb-card">
              <legend><span className="pb-step-no">3</span> When</legend>
              <div className="pb-date-row" role="listbox" aria-label="Day">
                {days.map((d) => {
                  const v = isoDate(d);
                  return (
                    <button type="button" key={v} role="option" aria-selected={form.date === v}
                      aria-label={d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                      className={`pb-date ${form.date === v ? 'is-active' : ''}`}
                      onClick={() => { set('date', v); if (form.time && v === isoDate(now) && Number(form.time.slice(0, 2)) <= now.getHours()) set('time', ''); }}>
                      <small>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</small>
                      <strong>{d.getDate()}</strong>
                      <small>{d.toLocaleDateString('en-GB', { month: 'short' })}</small>
                    </button>
                  );
                })}
              </div>
              {errors.date && <p className="pb-field-error">{errors.date}</p>}
              <div className="pb-chip-row pb-slots">
                {SLOTS.map((t) => (
                  <button type="button" key={t} disabled={!form.date || slotPassed(t)}
                    className={`pb-chip ${form.time === t ? 'is-active' : ''}`} onClick={() => set('time', t)}>{t}</button>
                ))}
              </div>
              {!form.date && <p className="pb-fine">Choose a day to see the times.</p>}
              {errors.time && <p className="pb-field-error">{errors.time}</p>}
            </fieldset>

            <fieldset className="pb-card">
              <legend><span className="pb-step-no">4</span> Your details</legend>
              <div className="row g-3">
                <div className="col-md-6 pb-field">
                  <label htmlFor="pb-name">Full name</label>
                  <input id="pb-name" value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" maxLength={200} />
                  {errors.name && <p className="pb-field-error">{errors.name}</p>}
                </div>
                <div className="col-md-6 pb-field">
                  <label htmlFor="pb-phone">Mobile number</label>
                  <div className="pb-phone">
                    <span>+971</span>
                    <input id="pb-phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} inputMode="tel" autoComplete="tel" placeholder="50 123 4567" />
                  </div>
                  {errors.phone && <p className="pb-field-error">{errors.phone}</p>}
                </div>
                <div className="col-md-6 pb-field">
                  <label htmlFor="pb-email">E-mail <small>(optional)</small></label>
                  <input id="pb-email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
                  {errors.email && <p className="pb-field-error">{errors.email}</p>}
                </div>
                <div className="col-md-6 pb-field">
                  <span className="pb-label">Parts you accept <small>(optional)</small></span>
                  <div className="pb-check-row">
                    {PARTS_OPTIONS.map((p) => (
                      <label key={p.key} className="pb-check">
                        <input type="checkbox" checked={form.parts.includes(p.key)} onChange={() => toggleParts(p.key)} /> {p.label}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="col-12 pb-field">
                  <label htmlFor="pb-notes">{cart.length ? 'Anything else we should know?' : 'What does your car need?'}</label>
                  <textarea id="pb-notes" rows={3} value={form.notes} onChange={(e) => set('notes', e.target.value)}
                    placeholder={cart.length ? 'Noises, warning lights, recent work…' : 'Describe the problem, e.g. noise when braking, A/C not cold…'} maxLength={2000} />
                  {errors.notes && <p className="pb-field-error">{errors.notes}</p>}
                </div>
                {/* Honeypot: hidden from people; bots fill it and the server drops the request. */}
                <div className="pb-hp" aria-hidden="true">
                  <label htmlFor="pb-website">Website</label>
                  <input id="pb-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} />
                </div>
                <div className="col-12">
                  <label className="pb-check">
                    <input type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} />
                    Pioneer may contact me by phone, SMS, WhatsApp or e-mail about this booking. I accept the{' '}
                    <Link href="/terms" target="_blank">Terms</Link> and <Link href="/privacy" target="_blank">Privacy Policy</Link>.
                  </label>
                  {errors.consent && <p className="pb-field-error">{errors.consent}</p>}
                </div>
              </div>
            </fieldset>
          </div>

          <aside className="pb-checkout-side">
            <div className="pb-card pb-summary">
              <h3>Your <span className="cs_accent_color">booking</span></h3>
              {cart.length ? (
                <ul className="pb-cart-list pb-cart-list-sm">
                  {cart.map((i) => (
                    <li key={i.id}>
                      <div><strong>{i.title}</strong><small>{i.categoryTitle}{i.duration ? ` · ${i.duration}` : ''}</small></div>
                      <span className="pb-cart-price">{i.price != null ? formatAed(i.price) : 'On inspection'}</span>
                      <button type="button" className="pb-icon-btn pb-danger" onClick={() => removeFromCart(i.id)} aria-label={`Remove ${i.title}`}><i className="bi bi-x-lg"></i></button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pb-fine">No services selected. Describe the problem in step 4, or <Link href="/services">add services from the menu</Link>.</p>
              )}
              <dl className="pb-summary-list">
                <div><dt>Car</dt><dd>{car ? carLabel(car) : '—'}</dd></div>
                <div><dt>Where</dt><dd>{form.mode === 'branch' ? (branch ? `${branch.name} branch` : '—') : `Pick-up, ${form.pickupEmirate}`}</dd></div>
                <div><dt>When</dt><dd>{form.date ? `${new Date(`${form.date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}${form.time ? `, ${form.time}` : ''}` : '—'}</dd></div>
              </dl>
              <div className="pb-total">
                <span>Estimated total</span>
                <strong>{totals.allPriced ? formatAed(totals.sum) : 'After inspection'}</strong>
              </div>
              {failure && (
                <div className="pb-alert" role="alert">
                  <strong>{failure.message}</strong>
                  {failure.errors?.length > 0 && <ul>{failure.errors.map((er) => <li key={er.field + er.message}>{er.message}</li>)}</ul>}
                  <span>Or call <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>.</span>
                </div>
              )}
              <button type="submit" className="cs_btn cs_style_1 w-100 justify-content-center" disabled={sending}>
                <span>{sending ? 'Sending…' : 'Book now'}</span><i className="bi bi-arrow-right"></i>
              </button>
              <p className="pb-fine">No payment now. You approve the estimate before any work starts.</p>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
