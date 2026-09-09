import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMarket } from '../context/MarketContext';
import { sendLead } from '../lib/leads';

const CONTENT = {
  en: {
    badge: 'Now in early access · United States, El Salvador, Kenya, Tanzania',
    hero: 'Know your odds.\nThen improve them.',
    heroSub: 'An honest score for your idea, from real local data — and the five things that improve your odds. Whether you are planning a launch or already open and fighting to grow.',
    heroTagline: "We'll say no when the numbers say no — and show you how to test cheaply before you commit.",
    heroCta: 'Get my venture score →',
    heroSub2: 'See how it works',
    heroFine: 'No sign-up required · Takes 2 minutes · 40 venture types across 4 countries',
    stats: [
      { number: '1 in 5',  label: 'new businesses close in their first year' },
      { number: '1 in 2',  label: 'are gone within five years' },
      { number: '400M+',   label: 'micro and small businesses worldwide' },
      { number: '$0',      label: 'most of them have ever spent on advice' },
    ],
    statsNote: 'Survival rates: U.S. Bureau of Labor Statistics, Business Employment Dynamics. Business count: World Bank MSME estimates.',
    whoTitle1: 'Starting out', whoTitle2: 'Already open',
    who1: [
      ['Should I do this?', 'Know your odds before you invest your savings.'],
      ['Do I have enough capital?', 'See your break-even week and cash runway.'],
      ['Is this the right city or idea?', 'Compare scores and find your best path.'],
    ],
    who2: [
      ['Why am I not breaking even yet?', "See the exact week you turn profitable and what\u2019s holding you back."],
      ['How do I grow from here?', 'Get 6 ranked improvements ordered by monthly profit impact.'],
      ['Should I pivot or stay the course?', 'Score your current venture and compare alternatives.'],
    ],
    who1Cta: 'Get my score before I launch →',
    who2Cta: 'Help me grow my existing business →',
    howLabel: 'Simple by design',
    howTitle: 'From idea to action plan in 5 minutes',
    howSub: 'No spreadsheets. No MBA required. Just answer a few questions and get a plan built for your specific business.',
    steps: [
      { title: 'Answer 5 questions', desc: 'Your venture type, city, capital, and team size. Takes under 2 minutes.' },
      { title: 'Get your eMentor Score', desc: 'A 0–100 score backed by local market data, competition analysis and financial modelling — including a low one, if that is what the numbers say.' },
      { title: 'Build your plan', desc: 'A 90-day action plan, break-even tracker, and improvement roadmap built for your business.' },
    ],
    howLink: 'See the full product walkthrough →',
    featLabel: 'The five',
    featTitle: 'One score, and five ways to improve it',
    features: [
      { icon: '📊', title: 'eMentor Score', desc: 'Know if it will work, and where. A 0–100 score built from local competition, demographics, your capital and your experience — not a generic calculator.' },
      { icon: '🧠', title: 'yourMentor', desc: 'AI and human mentors working from your actual numbers, not generic advice. Ask anything, any time.' },
      { icon: '💵', title: 'eM Loans', desc: 'How much you need, what your weekly record shows a lender, and a straight answer when borrowing is not the right move yet.' },
      { icon: '🛒', title: 'eM Marketplace', desc: 'Trusted suppliers at better prices — everything you need to buy, from learning through growing.' },
      { icon: '👥', title: 'eM Community', desc: "Ask people who have already done it. What you share never reaches anyone who would compete with you nearby." },
    ],
    venturesLabel: 'Modelled venture by venture — 40 types across four countries',
    ventures: [
      { emoji: '🌮', label: 'Taqueria' }, { emoji: '☕', label: 'Café' }, { emoji: '🍕', label: 'Pizzeria' },
      { emoji: '🛒', label: 'Grocery' }, { emoji: '🔨', label: 'Hardware' }, { emoji: '🎨', label: 'Craft Store' },
      { emoji: '✂️', label: 'Hair Salon' }, { emoji: '💼', label: 'Financial' }, { emoji: '⚖️', label: 'Legal' },
    ],
    quotesLabel: 'What makes this different',
    quotesTitle: 'Two promises',
    promises: [
      { title: "We'll say no when the numbers say no.", text: 'A score that only ever encourages you is worth nothing. If a place or an idea does not work, the app says so — and shows you what would change it.' },
      { title: 'We never ask what you sell.', text: 'Your revenue is yours. We ask for four numbers a week and never for your takings — what you buy tells us the direction of a business without you having to expose it.' },
    ],
    invLabel: 'For investors & partners',
    invTitle: 'The AI advisor that levels the playing field for small business.',
    invP1: 'More than 400 million micro and small businesses worldwide. Most have never had access to a real business advisor — someone who could tell them their odds, their break-even, and their next move.',
    invP2: 'eMentor is that mentor — for the founder who hasn\'t launched yet, and for the owner who\'s already open and fighting to break even. Institutional-quality guidance, at $0 to start.',
    invCta: 'Request investor deck →',
    invLink: 'Learn about the mission',
    ctaTitle: 'Find out where you stand.',
    ctaSub: 'Launching or already open — your eMentor Score, your break-even plan and your roadmap, free. No credit card, no commitment.',
    ctaNamePlaceholder: 'Your name',
    ctaPlaceholder: 'your@email.com',
    ctaSending: 'Sending…',
    ctaError: "That did not save. Please tell us what this says, or just start in the app:",
    ctaBtn: 'Get early access',
    ctaSuccess: "You're on the list!",
    ctaSuccessSub: "We'll be in touch soon. Try the app now →",
    ctaFine: 'Or try the app right now — no sign-up needed.',
  },
  es: {
    badge: 'En acceso anticipado · Estados Unidos, El Salvador, Kenia y Tanzania',
    hero: 'Conocé tus probabilidades.\nDespués, mejoralas.',
    heroSub: 'Un puntaje honesto para tu idea, con datos locales reales — y las cinco cosas que mejoran tus probabilidades. Ya sea que estés planeando abrir o que ya estés abierto y peleando por crecer.',
    heroTagline: 'Te decimos que no cuando los números dicen que no — y te mostramos cómo probarlo barato antes de comprometerte.',
    heroCta: 'Obtener mi puntaje →',
    heroSub2: 'Ver cómo funciona',
    heroFine: 'Sin registro · Toma 2 minutos · 40 tipos de negocio en 4 países',
    stats: [
      { number: '1 de 5', label: 'negocios nuevos cierran en su primer año' },
      { number: '1 de 2', label: 'ya no existen a los cinco años' },
      { number: '400M+',  label: 'micro y pequeños negocios en el mundo' },
      { number: '$0',     label: 'es lo que la mayoría ha gastado en asesoría' },
    ],
    statsNote: 'Supervivencia: Bureau of Labor Statistics de EE. UU. Cantidad de negocios: estimaciones del Banco Mundial.',
    whoTitle1: 'Empezando', whoTitle2: 'Ya abierto',
    who1: [
      ['¿Lo hago o no?', 'Conocé tus probabilidades antes de invertir tus ahorros.'],
      ['¿Tengo suficiente capital?', 'Mirá tu semana de equilibrio y cuánto efectivo te alcanza.'],
      ['¿Es la zona o la idea correcta?', 'Compará puntajes y encontrá tu mejor camino.'],
    ],
    who2: [
      ['¿Por qué todavía no llego al equilibrio?', 'Mirá exactamente cuándo tu negocio se vuelve rentable y qué te lo está impidiendo.'],
      ['¿Cómo crezco desde acá?', 'Obtené 6 mejoras ordenadas por su impacto en la ganancia mensual.'],
      ['¿Cambio de rumbo o sigo?', 'Puntuá tu negocio actual y compará alternativas.'],
    ],
    who1Cta: 'Obtené mi puntaje antes de abrir →',
    who2Cta: 'Ayudame a hacer crecer mi negocio →',
    howLabel: 'Simple por diseño',
    howTitle: 'De idea a plan de acción en 5 minutos',
    howSub: 'Sin hojas de cálculo. Sin título universitario. Respondé unas preguntas y recibí un plan hecho para tu negocio.',
    steps: [
      { title: 'Respondé 5 preguntas', desc: 'Tu tipo de negocio, zona, capital y tamaño de equipo. Toma menos de 2 minutos.' },
      { title: 'Obtené tu Puntaje eMentor', desc: 'Un puntaje de 0 a 100 respaldado por datos del mercado local, análisis de competencia y modelo financiero — incluso uno bajo, si eso dicen los números.' },
      { title: 'Construí tu plan', desc: 'Un plan de acción de 90 días, seguimiento del punto de equilibrio y una hoja de ruta de mejoras para tu negocio.' },
    ],
    howLink: 'Ver el recorrido completo del producto →',
    featLabel: 'Las cinco',
    featTitle: 'Un puntaje, y cinco formas de mejorarlo',
    features: [
      { icon: '📊', title: 'Puntaje eMentor', desc: 'Sabé si va a funcionar, y dónde. Un puntaje de 0 a 100 construido con la competencia local, la demografía, tu capital y tu experiencia — no una calculadora genérica.' },
      { icon: '🧠', title: 'yourMentor', desc: 'IA y mentores de carne y hueso trabajando con tus números reales, no con consejos genéricos. Preguntá lo que sea, cuando sea.' },
      { icon: '💵', title: 'eM Loans', desc: 'Cuánto necesitás, qué le muestra tu registro semanal a un prestamista, y una respuesta franca cuando pedir prestado todavía no es lo correcto.' },
      { icon: '🛒', title: 'eM Marketplace', desc: 'Proveedores de confianza a mejores precios — todo lo que necesitás comprar, desde que aprendés hasta que crecés.' },
      { icon: '👥', title: 'eM Community', desc: 'Preguntale a gente que ya lo hizo. Lo que compartís nunca llega a alguien que compita con vos cerca.' },
    ],
    venturesLabel: 'Modelado negocio por negocio — 40 tipos en cuatro países',
    ventures: [
      { emoji: '🫓', label: 'Pupusería' }, { emoji: '🍲', label: 'Comedor' }, { emoji: '🏪', label: 'Tienda de Abarrotes' },
      { emoji: '💊', label: 'Farmacia' }, { emoji: '🔧', label: 'Ferretería' }, { emoji: '📚', label: 'Librería' },
      { emoji: '✂️', label: 'Salón de Belleza' }, { emoji: '💰', label: 'Servicios Financieros' },
    ],
    quotesLabel: 'Qué nos hace diferentes',
    quotesTitle: 'Dos promesas',
    promises: [
      { title: 'Te decimos que no cuando los números dicen que no.', text: 'Un puntaje que solo te da ánimo no vale nada. Si una zona o una idea no funciona, la app te lo dice — y te muestra qué la cambiaría.' },
      { title: 'Nunca te preguntamos cuánto vendés.', text: 'Tus ingresos son tuyos. Te pedimos cuatro números por semana y nunca tus ventas — lo que comprás nos dice hacia dónde va el negocio sin que tengas que exponerlo.' },
    ],
    invLabel: 'Para inversores y socios',
    invTitle: 'El asesor de IA que nivela el campo de juego para los pequeños negocios.',
    invP1: 'Más de 400 millones de micro y pequeños negocios en el mundo. La mayoría nunca ha tenido acceso a un asesor empresarial real — alguien que pueda decirles sus probabilidades, su punto de equilibrio y su próximo paso.',
    invP2: 'eMentor es ese mentor — para el emprendedor que aún no ha lanzado, y para el dueño que ya está abierto y luchando por llegar al equilibrio. Orientación de calidad institucional, a $0 para comenzar.',
    invCta: 'Solicitar deck para inversores →',
    invLink: 'Conocer la misión',
    ctaTitle: 'Averiguá dónde estás parado.',
    ctaSub: 'Abriendo o ya abierto — tu Puntaje eMentor, tu plan de equilibrio y tu hoja de ruta, gratis. Sin tarjeta de crédito, sin compromiso.',
    ctaNamePlaceholder: 'Tu nombre',
    ctaPlaceholder: 'tu@email.com',
    ctaSending: 'Enviando…',
    ctaError: 'No se guardó. Contanos qué dice esto, o empezá directo en la app:',
    ctaBtn: 'Acceso anticipado',
    ctaSuccess: '¡Estás en la lista!',
    ctaSuccessSub: 'Te vamos a escribir. Probá la app ahora →',
    ctaFine: 'O probá la app ahora mismo — sin registro.',
  },
};

const STEP_COLORS = [
  { color: '#1a8a5a', bg: '#e8f5ef' },
  { color: '#185FA5', bg: '#e6f1fb' },
  { color: '#b45309', bg: '#fef3c7' },
];
const FEAT_COLORS = [
  { color: '#1a8a5a', bg: '#e8f5ef' },
  { color: '#185FA5', bg: '#e6f1fb' },
  { color: '#7c3aed', bg: '#f3f0ff' },
  { color: '#b45309', bg: '#fef3c7' },
  { color: '#be185d', bg: '#fdf2f8' },
];

export default function Home() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const { market, appUrl } = useMarket();
  const t = CONTENT[market.lang] || CONTENT.en;

  // This used to be `if (email) setSubmitted(true)` — the address never left
  // the browser. A name field was added because the endpoint requires one:
  // a lead you cannot address is a lead you cannot follow up.
  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || sending) return;
    setSending(true);
    setError(null);
    const { ok, detail } = await sendLead({
      name: name.trim(),
      email: email.trim(),
      source: 'website — home',
      notes: `Market: ${market.label}`,
    });
    setSending(false);
    if (ok) setSubmitted(true);
    else setError(detail);
  }

  return (
    <div style={{ paddingTop: 64 }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg, #f7f5f0 0%, #e8f5ef 100%)',
        padding: '96px 24px 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 400, height: 400, borderRadius: '50%', background: 'rgba(26,138,90,0.06)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -40, width: 300, height: 300, borderRadius: '50%', background: 'rgba(26,138,90,0.04)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 780, margin: '0 auto', position: 'relative' }}>
          <div className="fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid #b8dece', padding: '6px 14px', borderRadius: 20, marginBottom: 28 }}>
            <img src="/em-icon.png" alt="eM" style={{ height: 16, width: 'auto' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#1a8a5a' }}>{t.badge}</span>
          </div>

          <h1 className="serif fade-up-2" style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.15, marginBottom: 24 }}>
            {t.hero.split('\n').map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}
          </h1>

          <p className="fade-up-3" style={{ fontSize: 'clamp(16px, 2.5vw, 20px)', color: '#3d3d3d', lineHeight: 1.7, maxWidth: 620, margin: '0 auto 16px' }}>
            {t.heroSub}
          </p>

          <p className="fade-up-3" style={{ fontSize: 'clamp(14px, 2vw, 17px)', color: '#6b6b6b', lineHeight: 1.6, maxWidth: 520, margin: '0 auto 40px', fontStyle: 'italic' }}>
            {t.heroTagline}
          </p>

          <div className="fade-up-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={appUrl()} className="btn-primary" style={{ fontSize: 16, padding: '16px 32px' }}>
              {t.heroCta}
            </a>
            <Link to="/how-it-works" className="btn-outline" style={{ fontSize: 16, padding: '15px 28px' }}>
              {t.heroSub2}
            </Link>
          </div>

          <p style={{ marginTop: 20, fontSize: 13, color: '#6b6b6b' }}>{t.heroFine}</p>
        </div>
      </section>

      {/* ── WHO IT'S FOR ─────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '0 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid #e2ddd6' }}>
          <div style={{ padding: '40px 36px 40px 0', borderRight: '1px solid #e2ddd6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <span style={{ fontSize: 24 }}>🚀</span>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a' }}>{t.whoTitle1}</p>
            </div>
            {t.who1.map(([q, a], i) => (
              <div key={i} style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 3 }}>"{q}"</p>
                <p style={{ fontSize: 12, color: '#6b6b6b', lineHeight: 1.5 }}>{a}</p>
              </div>
            ))}
            <a href={appUrl()} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 13, fontWeight: 600, color: '#1a8a5a' }}>{t.who1Cta}</a>
          </div>

          <div style={{ padding: '40px 0 40px 36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <span style={{ fontSize: 24 }}>🏪</span>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a' }}>{t.whoTitle2}</p>
            </div>
            {t.who2.map(([q, a], i) => (
              <div key={i} style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 3 }}>"{q}"</p>
                <p style={{ fontSize: 12, color: '#6b6b6b', lineHeight: 1.5 }}>{a}</p>
              </div>
            ))}
            <a href={appUrl()} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 13, fontWeight: 600, color: '#1a8a5a' }}>{t.who2Cta}</a>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────── */}
      <section style={{ background: '#1a1a1a', padding: '40px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'center' }}>
          {t.stats.map(s => (
            <div key={s.number}>
              <p className="serif" style={{ fontSize: 36, fontWeight: 700, color: '#1a8a5a', marginBottom: 4 }}>{s.number}</p>
              <p style={{ fontSize: 13, color: '#a0a0a0', lineHeight: 1.4 }}>{s.label}</p>
            </div>
          ))}
        </div>
        <p style={{ maxWidth: 1100, margin: '24px auto 0', fontSize: 11, color: '#6b6b6b', textAlign: 'center', lineHeight: 1.5 }}>
          {t.statsNote}
        </p>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section style={{ padding: '96px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1a8a5a', marginBottom: 12 }}>{t.howLabel}</p>
            <h2 className="serif" style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, color: '#1a1a1a', marginBottom: 16 }}>{t.howTitle}</h2>
            <p style={{ fontSize: 16, color: '#6b6b6b', maxWidth: 520, margin: '0 auto' }}>{t.howSub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {t.steps.map((step, i) => (
              <div key={i} style={{ padding: 32, borderRadius: 16, background: STEP_COLORS[i].bg, border: `1px solid ${STEP_COLORS[i].color}22`, position: 'relative' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: STEP_COLORS[i].color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, marginBottom: 20 }}>{i + 1}</div>
                <h3 className="serif" style={{ fontSize: 20, fontWeight: 700, color: '#1a1a1a', marginBottom: 10 }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: '#3d3d3d', lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/how-it-works" style={{ fontSize: 14, fontWeight: 600, color: '#1a8a5a', textDecoration: 'underline' }}>{t.howLink}</Link>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', background: '#f7f5f0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1a8a5a', marginBottom: 12 }}>{t.featLabel}</p>
            <h2 className="serif" style={{ fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 700, color: '#1a1a1a' }}>{t.featTitle}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {t.features.map((f, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 14, padding: '28px 24px', border: '1px solid #e2ddd6', transition: 'transform 0.15s, box-shadow 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: FEAT_COLORS[i].bg, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: '#6b6b6b', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VENTURES STRIP ───────────────────────────────────── */}
      <section style={{ padding: '64px 24px', background: '#fff', textAlign: 'center' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#6b6b6b', marginBottom: 28 }}>{t.venturesLabel}</p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
            {t.ventures.map(v => (
              <div key={v.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 30, background: '#f7f5f0', border: '1px solid #e2ddd6', fontSize: 14, fontWeight: 500, color: '#3d3d3d' }}>
                <span style={{ fontSize: 18 }}>{v.emoji}</span> {v.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE TWO PROMISES ─────────────────────────────────── */}
      {/* This block replaced three testimonials attributed to "early testers"
          in East Palo Alto, Redwood City and San Jose. No such testers exist,
          and a product whose entire pitch is "we'll tell you the truth about
          your numbers" cannot open with invented praise. What goes here
          instead is the thing that is actually differentiating and actually
          true — the same two promises the app states on /about. */}
      <section style={{ padding: '80px 24px', background: '#f7f5f0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1a8a5a', marginBottom: 12 }}>{t.quotesLabel}</p>
            <h2 className="serif" style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 700, color: '#1a1a1a' }}>{t.quotesTitle}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 860, margin: '0 auto' }}>
            {t.promises.map((pr, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '0 14px 14px 0', padding: '28px 30px', border: '1px solid #e2ddd6', borderLeft: '4px solid #1a8a5a' }}>
                <p className="serif" style={{ fontSize: 19, fontWeight: 700, color: '#1a1a1a', lineHeight: 1.35, marginBottom: 10 }}>{pr.title}</p>
                <p style={{ fontSize: 14, color: '#6b6b6b', lineHeight: 1.65 }}>{pr.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INVESTOR SECTION ─────────────────────────────────── */}
      <section style={{ padding: '80px 24px', background: '#1a1a1a' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1a8a5a', marginBottom: 16 }}>{t.invLabel}</p>
          <h2 className="serif" style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 700, color: '#fff', lineHeight: 1.25, marginBottom: 20 }}>{t.invTitle}</h2>
          <p style={{ fontSize: 16, color: '#a0a0a0', lineHeight: 1.7, marginBottom: 16 }}>{t.invP1}</p>
          <p style={{ fontSize: 16, color: '#a0a0a0', lineHeight: 1.7, marginBottom: 40 }}>{t.invP2}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary" style={{ fontSize: 15, padding: '14px 28px' }}>{t.invCta}</Link>
            <Link to="/about" className="btn-ghost" style={{ fontSize: 15, padding: '13px 24px', color: '#a0a0a0', borderColor: '#333' }}>{t.invLink}</Link>
          </div>
        </div>
      </section>

      {/* ── EMAIL CTA ─────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #1a8a5a 0%, #146b46 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 className="serif" style={{ fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 700, color: '#fff', marginBottom: 16 }}>{t.ctaTitle}</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', marginBottom: 32, lineHeight: 1.6 }}>{t.ctaSub}</p>
          {submitted ? (
            <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 12, padding: '20px 24px', color: '#fff' }}>
              <p style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>✓ {t.ctaSuccess}</p>
              <p style={{ fontSize: 14, opacity: 0.85 }}>{t.ctaSuccessSub}</p>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, maxWidth: 480, margin: '0 auto', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder={t.ctaNamePlaceholder}
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  style={{ flex: '1 1 140px', minWidth: 140, padding: '14px 16px', borderRadius: 10, border: 'none', fontSize: 15, outline: 'none' }}
                />
                <input
                  type="email"
                  placeholder={t.ctaPlaceholder}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={{ flex: '1 1 180px', minWidth: 180, padding: '14px 16px', borderRadius: 10, border: 'none', fontSize: 15, outline: 'none' }}
                />
                <button
                  type="submit"
                  disabled={sending}
                  style={{ padding: '14px 24px', borderRadius: 10, border: 'none', background: '#fff', color: '#1a8a5a', fontSize: 15, fontWeight: 700, cursor: sending ? 'default' : 'pointer', opacity: sending ? 0.7 : 1, whiteSpace: 'nowrap' }}
                >
                  {sending ? t.ctaSending : t.ctaBtn}
                </button>
              </form>
              {error && (
                <p style={{ maxWidth: 480, margin: '12px auto 0', padding: '10px 14px', borderRadius: 10, background: 'rgba(0,0,0,0.18)', color: '#fff', fontSize: 13, lineHeight: 1.5, textAlign: 'left' }}>
                  {t.ctaError}{' '}
                  <span style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12, opacity: 0.9 }}>{error}</span>
                </p>
              )}
            </>
          )}
          <p style={{ marginTop: 16, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
            {t.ctaFine.split('—')[0]}—{' '}
            <a href={appUrl()} style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'underline' }}>
              {t.ctaFine.split('—')[1]?.trim()}
            </a>
          </p>
        </div>
      </section>

    </div>
  );
}
