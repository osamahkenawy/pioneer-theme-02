import { SITE } from '@/app/Data/site';

/*
 * Send a booking or quote request to the workshop system. It lands as an
 * enquiry plus a work order for the service advisors (car-workshop-backend,
 * POST /api/public/enquiries: origin allow-list, 10 requests/hour per IP,
 * honeypot field "website").
 * Returns { ok, data, message, errors }.
 */
export async function submitEnquiry(payload) {
  try {
    const res = await fetch(`${SITE.apiBase.replace(/\/$/, '')}/public/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ website: '', ...payload }),
    });
    const body = await res.json().catch(() => ({}));
    if (res.ok && body.success !== false) return { ok: true, data: body.data || {}, message: body.message };
    if (res.status === 429) {
      return { ok: false, message: 'Too many requests from this connection. Please call us or try again in an hour.' };
    }
    return { ok: false, message: body.message || 'We could not send your request.', errors: body.errors || [] };
  } catch {
    return { ok: false, message: 'We could not reach our booking system. Please check your connection, or call us.' };
  }
}

// A reference the browser makes up, so a double-click or retry is not a second booking.
export const newReference = (prefix = 'WEB') =>
  `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
