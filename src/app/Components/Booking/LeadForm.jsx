"use client"
/*
 * Request form for the programmes: service contract, extended warranty and
 * fleet maintenance. Sends one enquiry to the workshop system with the
 * programme as the service and the details in the notes.
 */
import Link from 'next/link';
import { useState } from 'react';
import { submitEnquiry, newReference } from './api';
import { PLANS, WARRANTY_TIERS } from '@/app/Data/plans';
import { CAR_MAKES } from '@/app/Data/carCatalog';
import { BRANCHES, SITE } from '@/app/Data/site';

const KINDS = {
  contract: {
    title: 'Book your service contract',
    choices: PLANS.map((p) => ({ id: p.id, label: p.name, detail: p.term })),
    initialChoice: 'plus',
    subject: (c) => `Service contract - ${c.label} (${c.detail})`,
    car: true, km: true,
  },
  warranty: {
    title: 'Get your warranty quote',
    choices: WARRANTY_TIERS.map((t) => ({ id: t.id, label: t.name })),
    initialChoice: 'executive',
    subject: (c) => `Extended warranty - ${c.label}`,
    car: true, plate: true, odometer: true, splitName: true,
  },
  fleet: {
    title: 'Get a fleet proposal',
    subject: () => 'Fleet maintenance agreement',
    company: true,
  },
};

const blank = { first: '', last: '', name: '', company: '', phone: '', email: '', make: '', model: '', year: '', plate: '', odometer: '', km: '', vehicles: '', branch: '', message: '', consent: false, website: '' };

export default function LeadForm({ kind = 'contract' }) {
  const k = KINDS[kind];
  const [f, setF] = useState(blank);
  const [choice, setChoice] = useState(k.initialChoice || null);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ sending: false, done: null, failure: null });
  const [reference, setReference] = useState(() => newReference('WEBQ'));
  const set = (key, v) => { setF((x) => ({ ...x, [key]: v })); setErrors((e) => ({ ...e, [key]: undefined })); };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = {};
    const name = k.splitName ? `${f.first.trim()} ${f.last.trim()}`.trim() : f.name.trim();
    if (k.splitName ? !f.first.trim() : !f.name.trim()) e[k.splitName ? 'first' : 'name'] = 'Required.';
    if (k.company && !f.company.trim()) e.company = 'Required.';
    if (!f.phone.trim() && !f.email.trim()) e.phone = 'Give us a phone number or an e-mail.';
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'That e-mail does not look right.';
    if (k.car && f.year && !/^\d{4}$/.test(f.year)) e.year = 'Four digits, e.g. 2021.';
    if (!f.consent) e.consent = 'Please accept so we can contact you.';
    setErrors(e);
    if (Object.keys(e).length) return;

    const c = k.choices?.find((x) => x.id === choice);
    const subject = k.subject(c || {});
    setState({ sending: true, done: null, failure: null });
    const res = await submitEnquiry({
      customerName: k.company ? `${name} (${f.company.trim()})` : name,
      phone: f.phone.trim() || undefined,
      email: f.email.trim() || undefined,
      service: subject,
      branch: f.branch || undefined,
      notes: [
        `Request from the website: ${subject}.`,
        k.company ? `Company: ${f.company.trim()}` : null,
        k.company && f.vehicles ? `Number of vehicles: ${f.vehicles}` : null,
        k.km && f.km ? `Kilometres per year: ${f.km}` : null,
        k.odometer && f.odometer ? `Odometer: ${f.odometer} km` : null,
        f.message.trim() ? `Message: ${f.message.trim()}` : null,
      ].filter(Boolean).join('\n'),
      vehicle: k.car ? {
        make: f.make || undefined, model: f.model.trim() || undefined, year: f.year || undefined,
        plateNumber: k.plate && f.plate.trim() ? f.plate.trim() : undefined,
      } : undefined,
      source: kind === 'fleet' ? 'Website - fleet enquiry' : `Website - ${kind} request`,
      reference,
      website: f.website,
    });
    if (res.ok) {
      setState({ sending: false, done: res.data.enquiryNumber || reference, failure: null });
      setF(blank);
      setReference(newReference('WEBQ'));
    } else {
      setState({ sending: false, done: null, failure: res });
    }
  };

  if (state.done) {
    return (
      <div className="pb-card pb-done pb-done-sm">
        <span className="pb-done-icon"><i className="bi bi-check-lg"></i></span>
        <h3>Thank you, we have your request</h3>
        <p>Reference <strong>{state.done}</strong>. Our team will contact you shortly.</p>
        <button type="button" className="pb-link" onClick={() => setState({ sending: false, done: null, failure: null })}>Send another request</button>
      </div>
    );
  }

  const field = (key, label, props = {}) => (
    <div className={`pb-field ${props.col || 'col-md-6'}`}>
      <label htmlFor={`lf-${kind}-${key}`}>{label}{props.optional && <small> (optional)</small>}</label>
      <input id={`lf-${kind}-${key}`} value={f[key]} onChange={(e) => set(key, e.target.value)} {...(props.input || {})} />
      {errors[key] && <p className="pb-field-error">{errors[key]}</p>}
    </div>
  );

  return (
    <form className="pb-card pb-lead" onSubmit={submit} noValidate>
      <h3 className="pb-card-title">{k.title}</h3>
      <div className="row g-3">
        {k.choices && (
          <div className="col-12 pb-field">
            <span className="pb-label">{kind === 'warranty' ? 'Cover level' : 'Plan'}</span>
            <div className="pb-chip-row">
              {k.choices.map((c) => (
                <button type="button" key={c.id} className={`pb-chip ${choice === c.id ? 'is-active' : ''}`} onClick={() => setChoice(c.id)}>{c.label}</button>
              ))}
            </div>
          </div>
        )}

        {k.company && <p className="pb-form-group col-12">Company and contact</p>}
        {k.company && field('company', 'Company name')}
        {k.splitName ? (<>{field('first', 'First name', { input: { autoComplete: 'given-name' } })}{field('last', 'Last name', { input: { autoComplete: 'family-name' } })}</>)
          : field('name', k.company ? 'Fleet manager name' : 'Full name', { input: { autoComplete: 'name' } })}
        {field('email', 'E-mail', { input: { type: 'email', autoComplete: 'email' } })}
        {field('phone', 'Mobile number', { input: { inputMode: 'tel', placeholder: '+971 50 123 4567' } })}

        {k.company && (
          <>
            <p className="pb-form-group col-12">Fleet details</p>
            {field('vehicles', 'Number of vehicles', { input: { inputMode: 'numeric' } })}
            <div className="pb-field col-md-6">
              <label htmlFor={`lf-${kind}-branch`}>Preferred branch</label>
              <select id={`lf-${kind}-branch`} value={f.branch} onChange={(e) => set('branch', e.target.value)}>
                <option value="">Any branch</option>
                {BRANCHES.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
              </select>
            </div>
          </>
        )}

        {k.car && (
          <>
            <p className="pb-form-group col-12">Your car</p>
            <div className="pb-field col-md-4">
              <label htmlFor={`lf-${kind}-make`}>Make</label>
              <select id={`lf-${kind}-make`} value={f.make} onChange={(e) => set('make', e.target.value)}>
                <option value="">Choose…</option>
                {CAR_MAKES.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            {field('model', 'Model', { col: 'col-md-4' })}
            {field('year', 'Year', { col: 'col-md-4', input: { inputMode: 'numeric', maxLength: 4 } })}
            {k.plate && field('plate', 'Plate number', { optional: true })}
            {k.odometer && field('odometer', 'Current odometer (km)', { input: { inputMode: 'numeric' } })}
            {k.km && field('km', 'Kilometres per year', { input: { placeholder: 'e.g. 25,000' } })}
          </>
        )}

        <div className="col-12 pb-field">
          <label htmlFor={`lf-${kind}-msg`}>Message <small>(optional)</small></label>
          <textarea id={`lf-${kind}-msg`} rows={3} value={f.message} onChange={(e) => set('message', e.target.value)} />
        </div>
        <div className="pb-hp" aria-hidden="true">
          <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set('website', e.target.value)} />
        </div>
        <div className="col-12">
          <label className="pb-check">
            <input type="checkbox" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} />
            I agree to the <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy Policy</Link>, and Pioneer may contact me about this request.
          </label>
          {errors.consent && <p className="pb-field-error">{errors.consent}</p>}
        </div>
        {state.failure && (
          <div className="col-12">
            <div className="pb-alert" role="alert">
              <strong>{state.failure.message}</strong> <span>Or call <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>.</span>
            </div>
          </div>
        )}
        <div className="col-12">
          <button type="submit" className="cs_btn cs_style_1" disabled={state.sending}>
            <span>{state.sending ? 'Sending…' : 'Submit'}</span><i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </form>
  );
}
