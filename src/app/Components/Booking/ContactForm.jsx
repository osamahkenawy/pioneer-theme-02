"use client"
import Link from 'next/link';
import { useState } from 'react';
import { SERVICE_CATEGORIES } from '@/app/Data/serviceMenu';
import { submitEnquiry, newReference } from './api';

const EMPTY = { name: '', phone: '', email: '', topic: '', message: '', website: '' };

/*
 * The theme's contact form, now sent to the workshop system as an enquiry
 * (same endpoint as bookings). `white` = white fields for the gray contact page.
 */
export default function ContactForm({ white = false }) {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ sending: false, done: null, failure: null });
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const field = `cs_form_field ${white ? 'cs_white_bg' : 'cs_radius_5'}`;

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!f.name.trim()) errs.name = 'Your name is required';
    if (!f.phone.trim() && !f.email.trim()) errs.phone = 'Give us a phone number or an e-mail so we can reply';
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) errs.email = 'That e-mail address does not look right';
    if (f.phone.trim() && !/^\+?[\d\s\-()]{7,20}$/.test(f.phone.trim())) errs.phone = 'That phone number does not look right';
    if (!f.message.trim()) errs.message = 'Tell us how we can help';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setState({ sending: true, done: null, failure: null });
    const topic = f.topic || 'General question';
    const res = await submitEnquiry({
      customerName: f.name.trim(),
      phone: f.phone.trim() || undefined,
      email: f.email.trim() || undefined,
      service: `Contact form: ${topic}`.slice(0, 190),
      notes: `Message from the website contact form.\nTopic: ${topic}\n\n${f.message.trim()}`,
      source: 'Website - contact form',
      reference: newReference('WEB-C'),
      website: f.website,
    });
    if (res.ok) {
      setState({ sending: false, done: res.data?.enquiryNumber || res.data?.number || true, failure: null });
      setF(EMPTY);
    } else {
      const fieldErrs = {};
      (res.errors || []).forEach((x) => { fieldErrs[x.field === 'customerName' ? 'name' : x.field] = x.message; });
      setErrors(fieldErrs);
      setState({ sending: false, done: null, failure: res.message });
    }
  };

  if (state.done) {
    return (
      <div className="pb-card pb-done pb-done-sm">
        <span className="pb-done-icon"><i className="bi bi-check-lg"></i></span>
        <h3>Thank you, we got your message</h3>
        <p>{typeof state.done === 'string' ? <>Your reference is <strong>{state.done}</strong>. </> : null}Our team will reply by phone or e-mail during working hours.</p>
        <button type="button" className="pb-link" onClick={() => setState({ sending: false, done: null, failure: null })}>Send another message</button>
      </div>
    );
  }

  const err = (k) => errors[k] && <p className="pb-field-error">{errors[k]}</p>;
  return (
    <form className="row cs_row_gap_30 cs_gap_y_30" onSubmit={submit} noValidate>
      <div className="col-sm-6">
        <input type="text" name="name" placeholder="Your name" className={field} value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" aria-label="Your name" />
        {err('name')}
      </div>
      <div className="col-sm-6">
        <input type="tel" name="phone" placeholder="Mobile number" className={field} value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" inputMode="tel" aria-label="Mobile number" />
        {err('phone')}
      </div>
      <div className="col-sm-6">
        <input type="email" name="email" placeholder="E-mail (optional)" className={field} value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" aria-label="E-mail" />
        {err('email')}
      </div>
      <div className="col-sm-6 position-relative">
        <select className={`form-select ${field}`} value={f.topic} onChange={(e) => set('topic', e.target.value)} aria-label="Topic">
          <option value="">What is it about?</option>
          {SERVICE_CATEGORIES.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
          <option value="Service Contract">Service Contract</option>
          <option value="Extended Warranty">Extended Warranty</option>
          <option value="Fleet Management">Fleet Management</option>
          <option value="Something else">Something else</option>
        </select>
      </div>
      <div className="col-12">
        <textarea name="message" rows={white ? 5 : 6} placeholder="Your message" className="cs_form_field" value={f.message} onChange={(e) => set('message', e.target.value)} aria-label="Your message"></textarea>
        {err('message')}
      </div>
      <div className="pb-hp" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set('website', e.target.value)} /></label>
      </div>
      {state.failure && <div className="col-12"><div className="pb-alert mb-0" role="alert">{state.failure}</div></div>}
      <div className="col-12">
        <button type="submit" className="cs_btn cs_style_1 cs_radius_5" disabled={state.sending}>
          <span>{state.sending ? 'Sending…' : 'Send message'}</span><i className="bi bi-arrow-right"></i>
        </button>
        <p className="pb-fine">By sending this you agree that Pioneer may reply by phone, WhatsApp or e-mail. See our <Link href="/privacy">Privacy Policy</Link>.</p>
      </div>
    </form>
  );
}
