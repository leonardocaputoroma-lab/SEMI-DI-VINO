/* =====================================================================
   CONTENUTI DEL LOCALE — Semi di Vino, enoteca con cucina (Via Alessandria 230, Roma).
   Stessa struttura del sito di Cantina Pierazzuoli: qui cambiano testi, contatti, orari, menu e media/.
   Fonti: Tripadvisor, Puntarella Rossa (ottobre 2026). Immagini e video generati con AI dalle foto vere della facciata.
   ===================================================================== */
window.SITE = {
  brand: { name: 'Semi di Vino', kind: 'Enoteca · Cucina', motto: 'Via Alessandria 230 · Trieste · Roma', tagline: 'Enoteca con cucina di famiglia, nel quartiere Trieste.',
    hello: 'Buonasera! Sono il concierge di Semi di Vino. Per quale sera e quante persone cerchi un tavolo?' },
  theme: { ink: '#150b0c', ivory: '#e8d3b0', dim: '#c4a983', accent: '#e2c9a1', wine: '#8a2232' },
  demoNotice: '',
  footer: 'Semi di Vino è gestito da Antica Gelateria Artigiana Srl · P.IVA 04880131000 · Via Alessandria 232/234, 00198 Roma',

  info: {
    address: 'Via Alessandria 230/232/234, Roma · Trieste',
    phone: '+393927474596',
    maps: 'https://www.google.com/maps/dir/?api=1&destination=Semi+di+Vino+Via+Alessandria+230+Roma',
    locale: 'semidivino',
    instagram: 'https://www.instagram.com/enotecasemidivino/',
    reviews: 'https://www.tripadvisor.it/Restaurant_Review-g187791-d32885423-Reviews-Semi_Di_Vino-Rome_Lazio.html',
    bookingUrl: 'https://script.google.com/macros/s/AKfycbxOuoxa1m78OM19UbLzJMcqWgfiLTGrIURCzPtX_nEC3eCx0N5gFyHtKTAFsYbR2g/exec',
    /* 0 = domenica; orari di dicembre 2026 dati dal locale: cena tutte le sere, pranzo dal martedì al venerdì */
    hours: [
      ['Domenica', [['18:00', '24:00']]], ['Lunedì', [['18:00', '24:00']]], ['Martedì', [['12:00', '15:00'], ['18:00', '24:00']]],
      ['Mercoledì', [['12:00', '15:00'], ['18:00', '24:00']]], ['Giovedì', [['12:00', '15:00'], ['18:00', '24:00']]],
      ['Venerdì', [['12:00', '15:00'], ['18:00', '24:00']]], ['Sabato', [['18:00', '01:00']]]
    ]
  },

  scenes: [
    { type: 'still', image: 'media/entra_poster.webp', id: 'ingresso', label: "L'ingresso", poster: 'media/entra_poster.webp', length: 0.001, fps: 24,
      vertical: true, cam: [1, 1, 0, 0, 0, 0],
      captions: [ { from: 0, to: .08, pos: 'hero' } ] }
  ],
  interlude: null,
  story: [],
  /* Dicono di noi: articolo di stampa mostrato prima della prenotazione */
  press: {
    source: 'Puntarella Rossa',
    url: 'https://www.puntarellarossa.it/2026/10/16/enoteca-semi-di-vino-roma/',
    date: '16 ottobre 2026', dateEn: '16 October 2026',
    quote: 'un’enoteca con cucina di cui si parla ancora poco',
    quoteEn: 'a wine bar with a kitchen that still gets talked about too little',
    text: 'Puntarella Rossa ha raccontato i nostri tre anni in via Alessandria: i vini di piccoli produttori e una cucina fatta di ricette di famiglia e prodotti di stagione.',
    textEn: 'Puntarella Rossa told the story of our three years in Via Alessandria: wines from small producers and a kitchen built on family recipes and seasonal produce.'
  },
  /* racconto: foto che scorrono da sole + frasi che cambiano */
  racconto: null,
  menuBg: [ { m: 'media/v3/MENU_m.jpg', d: 'media/v3/MENU_d.jpg' } ],

  animated: [],
  cartaBg: {},
  /* MENU VERO dalle lavagne del locale (novembre 2026): Pranzo e Cena. Cambia spesso: in sala ci sono anche i piatti del giorno. */
  menuNota: 'Il menu cambia spesso, segue il mercato e le stagioni. Ogni giorno ci sono anche piatti fuori carta: te li raccontiamo al tavolo.',
  menuNotaEn: 'Our menu changes often, following the market and the seasons. Every day there are also off-menu dishes: we’ll tell you about them at the table.',
  menuMotto: 'Il cliente deve sentirsi come a casa.',
  menuSets: {
    Pranzo: {
      courses: ['Antipasti e insalate', 'Primi e zuppe', 'Secondi', 'Contorni', 'Dolci', 'Vini'],
      menu: [
        { id: 'l1', course: 'Antipasti e insalate', name: 'Parmigiana di melanzane', desc: 'Come la fanno a casa.', price: '12' },
        { id: 'l2', course: 'Antipasti e insalate', name: 'Avocado toast', desc: 'Uovo morbido, caprino, pomodori secchi, mandorle e misticanza.', price: '12' },
        { id: 'l3', course: 'Antipasti e insalate', name: 'Tartare di manzo', desc: 'Cetriolini, spinacino e senape.', price: '13' },
        { id: 'l4', course: 'Antipasti e insalate', name: 'Insalata di misticanza', desc: 'Uovo morbido, feta, avocado, pomodori secchi e mandorle.', price: '12' },
        { id: 'l5', course: 'Primi e zuppe', name: 'Fregola, calamari e polpo', desc: '', price: '14' },
        { id: 'l6', course: 'Primi e zuppe', name: 'Cous cous tripolino', desc: '', price: '14' },
        { id: 'l7', course: 'Primi e zuppe', name: 'Zuppa di legumi, verdure e farro', desc: '', price: '13' },
        { id: 'l8', course: 'Primi e zuppe', name: 'Passatina di ceci', desc: 'Con cialde, feta, pomodori secchi e cavolo rosso.', price: '12' },
        { id: 'l9', course: 'Secondi', name: 'Pollo al forno e purè di patate', desc: '', price: '15' },
        { id: 'l10', course: 'Secondi', name: 'Polpette al pomodoro', desc: 'Basilico e pecorino.', price: '13' },
        { id: 'l11', course: 'Secondi', name: 'Tagliata di pollo', desc: 'Con finocchi gratinati.', price: '13' },
        { id: 'l12', course: 'Contorni', name: 'Padellaccia di verdure', desc: '', price: '6' },
        { id: 'l13', course: 'Contorni', name: 'Cicoria ripassata', desc: '', price: '6' },
        { id: 'l14', course: 'Dolci', name: 'Tiramisù', desc: '', price: '6' },
        { id: 'l15', course: 'Dolci', name: 'Panciotto', desc: '', price: '6' },
        { id: 'l16', course: 'Dolci', name: 'Cake all’arancio e cioccolato', desc: '', price: '6' },
        { id: 'vino', course: 'Vini', name: 'Vini al calice', desc: 'Ogni giorno una selezione diversa, da piccoli produttori: scritta sulla lavagna in sala.', price: '' },
        { id: 'v1', course: 'Vini', name: 'La cantina', desc: 'Bottiglie di vini naturali alle pareti: ti consigliamo quella giusta.', price: '' }
      ]
    },
    Cena: {
      courses: ['Antipasti', 'Primi', 'Secondi', 'Contorni', 'Dolci', 'Vini'],
      menu: [
        { id: 'c1', course: 'Antipasti', name: 'Selezione di formaggi', desc: '', price: '15' },
        { id: 'c2', course: 'Antipasti', name: 'Selezione di salumi', desc: '', price: '15' },
        { id: 'c3', course: 'Antipasti', name: 'Bruschette con alici', desc: 'Burro e limone candito.', price: '8' },
        { id: 'c4', course: 'Antipasti', name: 'Bruschette con caprino', desc: 'Capocollo e chutney di zucca.', price: '8' },
        { id: 'c5', course: 'Antipasti', name: 'Polpette di bollito*', desc: 'Con salsa verde.', price: '14' },
        { id: 'c6', course: 'Antipasti', name: 'Gyoza di maiale*', desc: 'Cavolo cinese e brodo asian.', price: '14' },
        { id: 'c7', course: 'Antipasti', name: 'Uovo crunchy', desc: 'Fonduta di grana, funghi e spinacino.', price: '12' },
        { id: 'c8', course: 'Antipasti', name: 'Pane al burro e manzo tonnato', desc: 'Limone e capperi.', price: '16' },
        { id: 'c9', course: 'Antipasti', name: 'Tartare di manzo', desc: 'Senape, cetriolini, demi-glace e spinacino.', price: '20' },
        { id: 'c10', course: 'Primi', name: 'Fregola', desc: 'Broccoletti, luganega e pecorino.', price: '16' },
        { id: 'c11', course: 'Primi', name: '“Creste di gallo”', desc: 'Ceci, baccalà e zafferano.', price: '16' },
        { id: 'c12', course: 'Primi', name: 'Gnocco', desc: 'Zucca, nocciole, porri e caprino.', price: '16' },
        { id: 'c13', course: 'Primi', name: 'Fettuccine al ragù di cortile', desc: '', price: '18' },
        { id: 'c14', course: 'Secondi', name: 'Agnello alla francese', desc: 'Purè di zucca e indivia.', price: '20' },
        { id: 'c15', course: 'Secondi', name: 'Calamaro ripieno', desc: 'Indivia glassata.', price: '20' },
        { id: 'c16', course: 'Secondi', name: 'Maiale in agrodolce', desc: 'Con pak choi.', price: '20' },
        { id: 'c17', course: 'Secondi', name: 'Faraona ripiena', desc: 'Purè di patate, cardoncelli e castagne.', price: '24' },
        { id: 'c18', course: 'Contorni', name: 'Padellaccia di verdure', desc: '', price: '6' },
        { id: 'c19', course: 'Contorni', name: 'Cicoria ripassata', desc: '', price: '6' },
        { id: 'c20', course: 'Dolci', name: 'Tiramisù', desc: '', price: '6' },
        { id: 'c21', course: 'Dolci', name: 'Crostata di ricotta e visciole', desc: '', price: '6' },
        { id: 'c22', course: 'Dolci', name: 'Zuppa inglese', desc: '', price: '6' },
        { id: 'vino2', course: 'Vini', name: 'Vini al calice', desc: 'Ogni sera una selezione diversa, da piccoli produttori: scritta sulla lavagna in sala.', price: '' },
        { id: 'v2', course: 'Vini', name: 'La cantina', desc: 'Bottiglie di vini naturali alle pareti: ti consigliamo quella giusta.', price: '' }
      ]
    }
  },

  booking: { title: 'Prenota il tuo tavolo', background: 'media/v3/BOOK_m.jpg', backgroundD: 'media/v3/BOOK_d.jpg', times: ['12:00', '12:30', '13:00', '13:30', '14:00', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'], maxGuests: 10,
    note: '' }
};

/* menu: prima delle 16 si apre il Pranzo, dopo la Cena */
(function () { var S = window.SITE, h = new Date().getHours(); S.menuSet = (h >= 6 && h < 16) ? 'Pranzo' : 'Cena';
  S.courses = S.menuSets[S.menuSet].courses; S.menu = S.menuSets[S.menuSet].menu; })();

/* computer: il nome resta a sinistra per tutto l'ingresso */
if (window.matchMedia && matchMedia('(min-aspect-ratio: 1/1)').matches) {
  window.SITE.scenes[0].captions[0].to = 1.5;
}

/* =====================================================================
   VERSIONE INGLESE — tasto IT/EN in alto. Lingua salvata nel browser;
   chi ha il telefono in un'altra lingua vede subito l'inglese.
   ===================================================================== */
(function () {
  var S = window.SITE, lang = 'it';
  try { lang = localStorage.getItem('pz_lang') || ((navigator.language || 'it').toLowerCase().indexOf('it') === 0 ? 'it' : 'en'); } catch (e) {}
  window.SITE_LANG = lang;
  if (lang !== 'en') return;
  S.brand.motto = 'Via Alessandria 230 · Trieste · Rome';
  S.brand.tagline = 'A wine shop with family cooking, in the Trieste district.';
  S.brand.kind = 'Wine shop · Kitchen';
  S.brand.scroll = 'Scroll to enter';
  S.brand.hello = 'Good evening! I am the Semi di Vino concierge. For which evening and how many people would you like a table?';
  var C = { 'Antipasti e insalate': 'Starters & salads', 'Primi e zuppe': 'Pasta & soups', Antipasti: 'Starters', Primi: 'Pasta', Secondi: 'Mains', Contorni: 'Sides', Dolci: 'Desserts', Vini: 'Wines' };
  S.menuMotto = 'Our guests should feel at home.';
  S.menuNota = S.menuNotaEn;
  var W = { vino: ['Wines by the glass', 'A different selection every day from small producers, written on the board.'], vino2: ['Wines by the glass', 'A different selection every night from small producers, written on the board.'],
    v1: ['The cellar', 'Natural wines on the walls: we’ll suggest the right bottle.'], v2: ['The cellar', 'Natural wines on the walls: we’ll suggest the right bottle.'] };
  ['Pranzo', 'Cena'].forEach(function (k) { var X = S.menuSets[k];
    X.menu.forEach(function (m) { if (W[m.id]) { m.name = W[m.id][0]; m.desc = W[m.id][1]; } m.course = C[m.course] || m.course; });
    X.courses = X.courses.map(function (c) { return C[c] || c; }); });
  S.courses = S.menuSets[S.menuSet].courses; S.menu = S.menuSets[S.menuSet].menu;
  var D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  S.info.hours.forEach(function (h, i) { h[0] = D[i]; });
  S.booking.title = 'Book your table';
  S.footer = 'Semi di Vino is run by Antica Gelateria Artigiana Srl · VAT 04880131000 · Via Alessandria 232/234, 00198 Rome';
})();
