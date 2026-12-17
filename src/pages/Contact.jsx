import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMarket } from '../context/MarketContext';
import { sendLead } from '../lib/leads';
import { CONTACT_EMAIL } from '../lib/appFacts';

// Both tabs used to `setSubmitted(true)` and stop there — the page promised
// a reply "within 24 hours" for a message that never left the browser. They
// now post to the same Leads table the app writes to, and a failure is shown
// rather than dressed up as a green tick. Every submit is a live Airtable
// row: test the states with a fetch stub, never a real send.
//
// December 2026: in Spanish too; no reply-time promises and no "investor
// deck" promise; the address is the one the app gives (eduardo@ementor.ai)
// instead of hello@ementor.ai. The Airtable values (type, venture, source)
// are unchanged so the table's options and views keep working.

// Airtable keeps the English value; the visitor reads their own language.
const VENTURES = [
  ['Taqueria', 'Taquería'],
  ['Café', 'Café'],
  ['Pizzeria / Fast food', 'Pizzería / comida rápida'],
  ['Grocery / Food store', 'Tienda de comestibles'],
  ['Hardware store', 'Ferretería'],
  ['Craft store', 'Tienda de manualidades'],
  ['Hair salon / Beauty', 'Salón de belleza'],
  ['Financial services', 'Servicios financieros'],
  ['Legal services', 'Servicios legales'],
  ['Other', 'Otro'],
];

const T = {
  en: {
    title: 'Let’s talk.',
    sub: 'Starting a business, running one, investing or partnering: write to us.',
    tabs: { user: 'I want to try eMentor', investor: 'I’m an investor or partner' },
    name: 'Your name', namePh: 'Maria Hernandez', investorNamePh: 'Your name',
    email: 'Email', emailPh: 'maria@example.com', investorEmailPh: 'you@organisation.com',
    venture: 'What kind of business? (optional)', venturePh: 'Choose one…',
    interest: 'Tell us about your interest', interestPh: 'I’m with [fund or organisation] and I’m interested in…',
    send: 'Send →', sending: 'Sending…',
    orApp: ['Or ', 'try the app now', ' — no account needed.'],
    doneTitle: 'Got it, thank you.',
    doneUser: 'In the meantime, the app is free and needs no account.',
    doneInvestor: 'We’ll write back to you by email.',
    openApp: 'Open the app →',
    failTitle: 'That didn’t send.',
    fail: ['Please email ', ' instead, and tell us it said: '],
    emailLabel: 'Email', basedLabel: 'Based in', based: 'Palo Alto, California',
  },
  es: {
    title: 'Hablemos.',
    sub: 'Si vas a empezar un negocio, ya tienes uno, o quieres invertir o colaborar: escríbenos.',
    tabs: { user: 'Quiero probar eMentor', investor: 'Soy inversionista o socio' },
    name: 'Tu nombre', namePh: 'María Hernández', investorNamePh: 'Tu nombre',
    email: 'Correo', emailPh: 'maria@ejemplo.com', investorEmailPh: 'tu@organizacion.com',
    venture: '¿Qué tipo de negocio? (opcional)', venturePh: 'Elige uno…',
    interest: 'Cuéntanos qué te interesa', interestPh: 'Soy de [fondo u organización] y me interesa…',
    send: 'Enviar →', sending: 'Enviando…',
    orApp: ['O ', 'prueba la app ahora', ' — sin crear una cuenta.'],
    doneTitle: 'Recibido, gracias.',
    doneUser: 'Mientras tanto, la app es gratis y no necesitas cuenta.',
    doneInvestor: 'Te respondemos por correo.',
    openApp: 'Abrir la app →',
    failTitle: 'No se envió.',
    fail: ['Escríbenos a ', ' y cuéntanos que decía: '],
    emailLabel: 'Correo', basedLabel: 'Desde', based: 'Palo Alto, California',
  },
};

const EMPTY = { name: '', email: '', venture: '', message: '' };

export default function Contact() {
  const { market, appUrl, lang } = useMarket();
  const t = T[lang];
  const [params] = useSearchParams();
  // The home page's "Get in touch" for investors opens this tab directly.
  const [tab, setTab] = useState(params.get('for') === 'investor' ? 'investor' : 'user');
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const isInvestor = tab === 'investor';
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  function choose(key) {
    setTab(key);
    setSubmitted(false);
    setError(null);
    setForm(EMPTY);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    const { ok, detail } = await sendLead({
      name: form.name.trim(),
      email: form.email.trim(),
      type: isInvestor ? 'Investor / partner' : 'Entrepreneur',
      venture: isInvestor ? undefined : (form.venture || undefined),
      notes: [form.message.trim(), `Market: ${market.label}`].filter(Boolean).join('\n'),
      source: isInvestor ? 'website — contact (investor)' : 'website — contact (user)',
    });
    setSending(false);
    if (ok) setSubmitted(true);
    else setError(detail);
  }

  const mail = <a className="inline-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

  return (
    <>
      <section className="page-hero">
        <div className="narrow stack">
          <h1 className="h1">{t.title}</h1>
          <p className="lead">{t.sub}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="narrow stack">
          <div className="tabs" role="tablist">
            {['user', 'investor'].map(key => (
              <button key={key} type="button" role="tab" aria-selected={tab === key}
                className={`tab${tab === key ? ' tab-on' : ''}`} onClick={() => choose(key)}>
                {t.tabs[key]}
              </button>
            ))}
          </div>

          <article className="card contact-card">
            {submitted ? (
              <div className="home-done" role="status">
                <p className="h3">✓ {t.doneTitle}</p>
                <p className="text">{isInvestor ? t.doneInvestor : t.doneUser}</p>
                {!isInvestor && <a className="link" href={appUrl()}>{t.openApp}</a>}
              </div>
            ) : (
              <form className="stack contact-form" onSubmit={handleSubmit}>
                <label className="field">
                  <span className="field-label">{t.name}</span>
                  <input className="input" type="text" autoComplete="name" required
                    placeholder={isInvestor ? t.investorNamePh : t.namePh} value={form.name} onChange={set('name')} />
                </label>
                <label className="field">
                  <span className="field-label">{t.email}</span>
                  <input className="input" type="email" autoComplete="email" required
                    placeholder={isInvestor ? t.investorEmailPh : t.emailPh} value={form.email} onChange={set('email')} />
                </label>
                {isInvestor ? (
                  <label className="field">
                    <span className="field-label">{t.interest}</span>
                    <textarea className="input" required rows={5} placeholder={t.interestPh} value={form.message} onChange={set('message')} />
                  </label>
                ) : (
                  <label className="field">
                    <span className="field-label">{t.venture}</span>
                    <select className="input" value={form.venture} onChange={set('venture')}>
                      <option value="">{t.venturePh}</option>
                      {VENTURES.map(([value, es]) => <option key={value} value={value}>{lang === 'es' ? es : value}</option>)}
                    </select>
                  </label>
                )}
                <button type="submit" className="btn-primary" disabled={sending}>{sending ? t.sending : t.send}</button>
                {!isInvestor && (
                  <p className="note" style={{ textAlign: 'center' }}>
                    {t.orApp[0]}<a className="inline-link" href={appUrl()}>{t.orApp[1]}</a>{t.orApp[2]}
                  </p>
                )}
                {error && (
                  <div className="form-error" role="alert">
                    <p style={{ fontWeight: 700, marginBottom: 4 }}>{t.failTitle}</p>
                    <p>{t.fail[0]}{mail}{t.fail[1]}<code>{error}</code></p>
                  </div>
                )}
              </form>
            )}
          </article>

          <div className="grid contact-info">
            <article className="card card-quiet">
              <p className="label-caps">{t.emailLabel}</p>
              <p className="text">{mail}</p>
            </article>
            <article className="card card-quiet">
              <p className="label-caps">{t.basedLabel}</p>
              <p className="text">{t.based}</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
