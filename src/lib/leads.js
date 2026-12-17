import { getSessionId } from './session';

// ── Sending a lead somewhere real ─────────────────────────────────────────
//
// Both forms on this site used to be theatre: they set a local `submitted`
// flag, printed "We'll be in touch soon", and dropped the address on the
// floor. Nobody was ever in touch, because nothing ever left the browser.
//
// They now post to the same endpoint the app uses, so a name typed on the
// marketing site lands in the same Leads table as one typed after a score.
// `source` is what tells the two apart when you read the table.
//
// Returns { ok, detail } rather than throwing, and the caller SHOWS detail.
// A failed save that looks identical to a successful one is the bug we just
// spent a session finding on the app side; not repeating it here.
//
// Each submit writes a row to a live Airtable base. Test the form states with
// a fetch stub in the browser, never with a real submit.

const LEADS = 'https://app.ementor.ai/api/leads';
const EXPANSION = 'https://app.ementor.ai/api/expansion-request';

async function post(endpoint, fields) {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // NOTE: this id is per-origin. localStorage on ementor.ai is a
      // different store from app.ementor.ai, so it does NOT join a website
      // lead to that person's later app session — it only groups repeat
      // submissions from the same browser on this site.
      body: JSON.stringify({ ...fields, sessionId: getSessionId() }),
    });

    if (res.ok) return { ok: true };

    // Surface the server's own words. Airtable's failures are specific
    // ("UNKNOWN_FIELD_NAME", "INVALID_MULTIPLE_CHOICE_OPTIONS") and that
    // string is usually the whole diagnosis.
    let detail = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      if (body?.message) detail = body.message;
      if (body?.type) detail += ` · ${body.type}`;
      // The API passes Airtable's reply on as text. Stringifying that text
      // again escaped its quotes, so the type never matched and the one
      // useful word ("INVALID_MULTIPLE_CHOICE_OPTIONS") was dropped.
      const raw = typeof body?.detail === 'string' ? body.detail : JSON.stringify(body?.detail || '');
      const m = raw.match(/"type"\s*:\s*"([A-Z_]+)"/);
      if (m) detail += ` · ${m[1]}`;
    } catch { /* Keep the status code; it is better than nothing. */ }
    return { ok: false, detail };
  } catch (e) {
    // Offline, DNS, or a CORS refusal — all indistinguishable from here.
    return { ok: false, detail: e?.message ? `Network: ${e.message}` : 'Network error' };
  }
}

export function sendLead(fields) {
  return post(LEADS, fields);
}

// "Ask for your country" in the country picker. It used to swallow every
// failure and say thank you; it now reports one the same way the lead forms do.
export function sendExpansionRequest(fields) {
  return post(EXPANSION, fields);
}
