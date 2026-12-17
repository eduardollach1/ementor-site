// The two promises, used on Home and About. One copy, so they cannot drift.
//
// The first is the app's own (About.jsx, "Two promises").
//
// The second replaced "We never ask what you sell … never for your takings"
// (December 2026). That stopped being true: the app's «Mi negocio» keeps an
// owner's own sales and purchases, with their approval, and the rule that
// governs them is the app's ("An owner's data is theirs", its CLAUDE.md):
// they can see, export or delete it, and it reaches a lender only with their
// yes for that lender. A "we never sell them" line was drafted here (the
// app's privacy page says "We do not sell your information or use it for
// advertising") and Eduardo cut it from the site, 17 Dec 2026.
export const SAY_NO = {
  en: {
    title: 'We’ll say no when the numbers say no.',
    text: 'A score that only ever encourages you is worth nothing. If a place or an idea does not work, the app says so, and shows you what would change it.',
  },
  es: {
    title: 'Te decimos que no cuando los números dicen que no.',
    text: 'Un puntaje que solo te da ánimo no vale nada. Si una zona o una idea no funciona, la app te lo dice, y te muestra qué la cambiaría.',
  },
};

export const NUMBERS_ARE_YOURS = {
  en: {
    title: 'Your numbers are yours.',
    text: 'The app keeps the sales and purchases you note, with your approval. You can see them, download them or delete them. They go to a lender only if you say yes to that lender.',
  },
  es: {
    title: 'Tus números son tuyos.',
    text: 'La app guarda las ventas y compras que anotas, con tu aprobación. Puedes verlas, descargarlas o borrarlas. Le llegan a un prestamista solo si le dices que sí a ese prestamista.',
  },
};
