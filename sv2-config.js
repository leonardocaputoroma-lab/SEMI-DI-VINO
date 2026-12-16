/* =====================================================================
   SEMI DI VINO · CARTE E MENU (versione colorata)
   Qui cambi testi, contatti, orari, menu, prezzi, foto e colori.
   Non serve toccare index.html.

   REGOLE VELOCI
   - I testi con due lingue sono scritti così:  { it: 'italiano', en: 'english' }
   - Per sostituire una foto: metti il nuovo file in media/ con lo stesso nome.
   - Dopo ogni modifica salva il file e ricarica la pagina.
   - Unica eccezione: titolo e descrizione per Google e WhatsApp sono
     in cima a index.html (righe "title", "description", "og:").
   ===================================================================== */
window.SV2 = {

  /* ---------- IL LOCALE ---------- */
  brand: {
    name: 'Semi di Vino',
    kind: { it: 'Enoteca · Cucina', en: 'Wine shop · Kitchen' },
    tagline: {
      it: 'Enoteca con cucina di famiglia, nel quartiere Trieste.',
      en: 'A wine shop with family cooking, in the Trieste district.'
    },
    payoff: 'fermenti · cibarie'
  },

  /* ---------- COLORI (presi da insegna, logo tondo e carte) ---------- */
  theme: {
    bordeaux: '#83171c',
    nero: '#1b1718',
    crema: '#eecd8d',
    carta: '#f7efd8',
    oro: '#eec039',
    blu: '#304699',
    menta: '#9ad3c4',
    verde: '#6fa893',
    bottiglia: '#25301f'
  },

  /* ---------- CONTATTI E ORARI ---------- */
  info: {
    address: { it: 'Via Alessandria 230/232/234, Roma · Trieste', en: 'Via Alessandria 230/232/234, Rome · Trieste' },
    street: 'Via Alessandria 230/232/234',
    city: 'Roma',
    cap: '00198',
    phone: '+393927474596',
    maps: 'https://www.google.com/maps/dir/?api=1&destination=Semi+di+Vino+Via+Alessandria+230+Roma',
    instagram: 'https://www.instagram.com/enotecasemidivino/',
    reviews: 'https://www.tripadvisor.it/Restaurant_Review-g187791-d32885423-Reviews-Semi_Di_Vino-Rome_Lazio.html',

    /* sistema di prenotazione (Google Apps Script): non cambiare se funziona */
    bookingUrl: 'https://script.google.com/macros/s/AKfycbxOuoxa1m78OM19UbLzJMcqWgfiLTGrIURCzPtX_nEC3eCx0N5gFyHtKTAFsYbR2g/exec',
    locale: 'semidivino',

    /* ORARI: una riga per giorno, da domenica a sabato.
       []                                   = chiuso
       [['12:00','15:00']]                  = un turno
       [['12:00','15:00'],['18:00','24:00']] = pranzo e cena
       Se si chiude dopo mezzanotte scrivi l'ora vera, es. ['18:00','01:00'] */
    hours: [
      /* domenica  */ [['18:00', '24:00']],
      /* lunedì    */ [['18:00', '24:00']],
      /* martedì   */ [['12:00', '15:00'], ['18:00', '24:00']],
      /* mercoledì */ [['12:00', '15:00'], ['18:00', '24:00']],
      /* giovedì   */ [['12:00', '15:00'], ['18:00', '24:00']],
      /* venerdì   */ [['12:00', '15:00'], ['18:00', '24:00']],
      /* sabato    */ [['18:00', '01:00']]
    ],
    groups: {
      it: 'Cene private, compleanni e gruppi: chiamaci.',
      en: 'Private dinners, birthdays and groups: give us a call.'
    }
  },

  /* ---------- INGRESSO (la ripresa che avanza con lo scroll) ---------- */
  ingresso: {
    /* fotogrammi: cartella e quanti sono (telefono in verticale, computer in orizzontale).
       Il primo fotogramma (001.webp) è richiamato anche in index.html: se cambi cartella, aggiornalo anche lì. */
    mobile: { dir: 'media/ingresso/m/', count: 100 },
    desktop: { dir: 'media/ingresso/d/', count: 101 },
    via: 'Via Alessandria 230',
    entra: { it: 'Entra', en: 'Step inside' },
    scorri: { it: 'oppure scorri', en: 'or scroll' },
    benvenuti: { it: 'Benvenuti da Semi di Vino', en: 'Welcome to Semi di Vino' }
  },

  /* ---------- I VINI (titolo e piccola descrizione sopra le foto delle bottiglie) ---------- */
  vini: {
    titolo: { it: 'I nostri vini', en: 'Our wines' },
    motto: { it: 'Ti consigliamo la bottiglia giusta.', en: 'We’ll point you to the right bottle.' },
    /* breve descrizione */
    frasi: [
      { it: 'Vini naturali di piccoli produttori, alle pareti e nel calice.', en: 'Natural wines from small producers, on the walls and in your glass.' },
      { it: 'Al calice, ogni giorno una selezione diversa.', en: 'By the glass, a different selection every day.' }
    ],
    /* foto che scorrono: per cambiarle metti qui i file delle bottiglie */
    foto: ['media/vini/terpin.webp', 'media/vini/heure-bleue.webp', 'media/vini/tschida.webp', 'media/vini/matassa.webp', 'media/vini/canlibero.webp', 'media/vini/jura.webp', 'media/vini/love-and-pif.webp', 'media/vini/panorama.webp', 'media/vini/botte.webp', 'media/vini/arbois.webp', 'media/vini/olla.webp']
  },

  /* ---------- LE TRE CARTE ---------- */
  carte: {
    titolo: { it: 'Pesca una carta', en: 'Pick a card' },
    sotto: { it: 'Tocca una carta e girala', en: 'Tap a card to turn it over' },
    lista: [
      {
        img: 'media/sv2/marchio/carta-madonna.webp', w: 900, h: 1542, colore: '#cfe8dc',
        retro: 'media/sv2/marchio/retro-madonna.webp', retroPos: '50% 25%',
        alt: { it: 'Carta della Madonna che versa il vino', en: 'Card of the Madonna pouring wine' },
        titolo: { it: 'La cucina', en: 'The kitchen' },
        num: 'I',
        testo: { it: 'Ricette di famiglia e cucina di stagione. Piatti sinceri, come a casa.', en: 'Family recipes and seasonal cooking. Honest dishes, just like home.' },
        bottone: { it: 'La nostra cucina', en: 'Our kitchen' },
        link: '#menu'
      },
      {
        img: 'media/sv2/marchio/carta-bottiglia.webp', w: 900, h: 1606, colore: '#f8d571',
        retro: 'media/sv2/marchio/retro-bottiglia.webp', retroPos: '50% 30%',
        alt: { it: 'Carta della bottiglia con l’aureola', en: 'Card of the bottle with a halo' },
        titolo: { it: 'I vini', en: 'The wines' },
        num: 'II',
        testo: { it: 'Vini di piccoli produttori. Al calice, ogni giorno una selezione diversa.', en: 'Wines from small producers. By the glass, a different selection every day.' },
        bottone: { it: 'I nostri vini', en: 'Our wines' },
        link: '#vini'
      },
      {
        img: 'media/sv2/marchio/carta-appeso.webp', w: 900, h: 1570, colore: '#e3c8b2',
        retro: 'media/sv2/marchio/retro-appeso.webp', retroPos: '50% 20%',
        alt: { it: 'Carta XII: la bottiglia appesa', en: 'Card XII: the hanging bottle' },
        titolo: { it: 'Il tavolo', en: 'The table' },
        num: 'XII',
        testo: { it: 'Non restare appeso: prenota il tuo tavolo.', en: 'Don’t be left hanging: book your table.' },
        bottone: { it: 'Prenota', en: 'Book' },
        link: '#prenota'
      }
    ]
  },

  /* ---------- LA NOSTRA STORIA ----------
     Quattro scene a tutto schermo: foto grande che sfuma nel colore + frase + una piccola foto-santino sovrapposta.
     foto      = nome della foto grande (media/foto/NOME-720.webp e NOME-1400.webp)
     dettaglio = nome della foto piccola (deve essere una foto elencata nella GALLERIA qui sotto)
     colore    = bordeaux, blu, bottiglia oppure nero
     pos       = punto della foto da tenere al centro quando viene ritagliata, es. '50% 35%' */
  racconto: {
    titolo: { it: 'La nostra storia', en: 'Our story' },
    slides: [
      { foto: 'Y1', w: 1179, h: 1295, colore: 'bordeaux', pos: '50% 50%', dettaglio: 'R3',
        alt: { it: 'Clienti a tavola tra gli scaffali di bottiglie', en: 'Guests at a table among the wine shelves' },
        t: { it: 'Nel cuore di Trieste-Salario, dove il vino artigianale incontra la buona cucina.', en: 'In the heart of Trieste-Salario, where craft wine meets good food.' } },
      { foto: 'N2', w: 1400, h: 1867, colore: 'blu', pos: '50% 38%', dettaglio: 'W2',
        alt: { it: 'Un angolo della sala con l’insegna al neon', en: 'A corner of the room with the neon sign' },
        t: { it: 'Ogni dettaglio è figlio delle nostre passioni.', en: 'Every detail comes from our passions.' } },
      { foto: 'R6', w: 1400, h: 1867, colore: 'bottiglia', pos: '50% 55%', dettaglio: 'F3',
        alt: { it: 'La sala con il tavolo tondo e l’insegna Enoteca Ristorante', en: 'The dining room with the round table and the Enoteca Ristorante sign' },
        t: { it: 'Una cucina sincera, di tradizione familiare.', en: 'Honest cooking, rooted in family tradition.' } },
      { foto: 'N3', w: 1400, h: 1867, colore: 'nero', pos: '50% 62%', dettaglio: 'X1',
        alt: { it: 'Il quadro della Madonna sopra l’insegna Semi di Vino', en: 'The Madonna painting above the Semi di Vino sign' },
        t: { it: 'Un’esperienza autentica, conviviale, vera.', en: 'An authentic, convivial, genuine experience.' } }
    ]
  },

  /* ---------- GALLERIA (le foto appese nel menu: sono le foto del sito, in media/v3/) ----------
     piccola = strip_GNN.webp (nella fila), grande = GNN_d.jpg (quando la tocchi) */
  galleria: {
    titolo: { it: 'Dal locale', en: 'From the house' },
    lista: [
      { id: 'G01', alt: { it: 'Fettuccine al ragù', en: 'Fettuccine with ragù' } },
      { id: 'G02', alt: { it: 'Gnocchi alla zucca e nocciole', en: 'Pumpkin gnocchi with hazelnuts' } },
      { id: 'G03', alt: { it: 'La sala e lo scaffale dei vini', en: 'The dining room and the wine shelves' } },
      { id: 'G04', alt: { it: 'Un secondo con purè e castagne', en: 'A main with mash and chestnuts' } },
      { id: 'G05', alt: { it: 'Il tavolo tondo sotto le bottiglie', en: 'The round table under the bottles' } },
      { id: 'G06', alt: { it: 'Calamaro ripieno con indivia', en: 'Stuffed squid with endive' } },
      { id: 'G07', alt: { it: 'Fregola con broccoletti', en: 'Fregola with broccoli rabe' } },
      { id: 'G08', alt: { it: 'Carciofo ripieno', en: 'Stuffed artichoke' } },
      { id: 'G09', alt: { it: 'Pasta e ceci', en: 'Pasta and chickpeas' } },
      { id: 'G10', alt: { it: 'Pane al burro e manzo tonnato', en: 'Buttered bread with beef in tuna sauce' } },
      { id: 'G11', alt: { it: 'Polpette di bollito', en: 'Boiled-meat croquettes' } },
      { id: 'G12', alt: { it: 'Agnello con purè di zucca', en: 'Lamb with pumpkin purée' } },
      { id: 'G13', alt: { it: 'In cucina', en: 'In the kitchen' } },
      { id: 'G14', alt: { it: 'Polpette su purè', en: 'Meatballs on mash' } },
      { id: 'G15', alt: { it: 'Faraona ripiena con purè', en: 'Stuffed guinea fowl with mash' } }
    ]
  },

  /* ---------- MENU ----------
     Menu vero dalle lavagne del locale (novembre 2026).
     Prima delle 16 il sito apre il Pranzo, dopo la Cena.
     Per ogni piatto: name = nome, desc = descrizione (anche vuota ''), price = prezzo in euro.
     Facoltativi per l'inglese: nameEn e descEn. */
  menu: {
    titolo: { it: 'La nostra cucina', en: 'Our kitchen' },
    /* per ora al posto del menu scritto ci sono queste frasi (il menu completo si rimette più avanti) */
    frasi: [
      { it: 'Ricette di famiglia e cucina di stagione. Piatti sinceri, come a casa.', en: 'Family recipes and seasonal cooking. Honest dishes, just like home.' }
    ],
    bottone: { it: 'Prenota un tavolo', en: 'Book a table' },
    mascotte: 'media/sv2/marchio/madonna.gif',
    mascotteAlt: { it: 'La Madonna di Semi di Vino con un piatto e un calice di rosso', en: 'The Semi di Vino Madonna with a plate and a glass of red' },
    motto: { it: 'Il cliente deve sentirsi come a casa.', en: 'Our guests should feel at home.' },
    nota: {
      it: 'Il menu cambia spesso, segue il mercato e le stagioni. Ogni giorno ci sono anche piatti fuori carta: te li raccontiamo al tavolo.',
      en: 'Our menu changes often, following the market and the seasons. Every day there are also off-menu dishes: we’ll tell you about them at the table.'
    },
    oraCena: 16,
    nomiSet: { Pranzo: { it: 'Pranzo', en: 'Lunch' }, Cena: { it: 'Cena', en: 'Dinner' } },
    /* nomi delle portate in inglese */
    portateEn: {
      'Antipasti e insalate': 'Starters & salads', 'Primi e zuppe': 'Pasta & soups', 'Antipasti': 'Starters',
      'Primi': 'Pasta', 'Secondi': 'Mains', 'Contorni': 'Sides', 'Dolci': 'Desserts', 'Vini': 'Wines'
    },
    sets: {
      Pranzo: {
        courses: ['Antipasti e insalate', 'Primi e zuppe', 'Secondi', 'Contorni', 'Dolci', 'Vini'],
        items: [
          { course: 'Antipasti e insalate', name: 'Parmigiana di melanzane', desc: 'Come la fanno a casa.', price: '12' },
          { course: 'Antipasti e insalate', name: 'Avocado toast', desc: 'Uovo morbido, caprino, pomodori secchi, mandorle e misticanza.', price: '12' },
          { course: 'Antipasti e insalate', name: 'Tartare di manzo', desc: 'Cetriolini, spinacino e senape.', price: '13' },
          { course: 'Antipasti e insalate', name: 'Insalata di misticanza', desc: 'Uovo morbido, feta, avocado, pomodori secchi e mandorle.', price: '12' },
          { course: 'Primi e zuppe', name: 'Fregola, calamari e polpo', desc: '', price: '14' },
          { course: 'Primi e zuppe', name: 'Cous cous tripolino', desc: '', price: '14' },
          { course: 'Primi e zuppe', name: 'Zuppa di legumi, verdure e farro', desc: '', price: '13' },
          { course: 'Primi e zuppe', name: 'Passatina di ceci', desc: 'Con cialde, feta, pomodori secchi e cavolo rosso.', price: '12' },
          { course: 'Secondi', name: 'Pollo al forno e purè di patate', desc: '', price: '15' },
          { course: 'Secondi', name: 'Polpette al pomodoro', desc: 'Basilico e pecorino.', price: '13' },
          { course: 'Secondi', name: 'Tagliata di pollo', desc: 'Con finocchi gratinati.', price: '13' },
          { course: 'Contorni', name: 'Padellaccia di verdure', desc: '', price: '6' },
          { course: 'Contorni', name: 'Cicoria ripassata', desc: '', price: '6' },
          { course: 'Dolci', name: 'Tiramisù', desc: '', price: '6' },
          { course: 'Dolci', name: 'Panciotto', desc: '', price: '6' },
          { course: 'Dolci', name: 'Cake all’arancio e cioccolato', desc: '', price: '6' },
          { course: 'Vini', name: 'Vini al calice', desc: 'Ogni giorno una selezione diversa, da piccoli produttori: scritta sulla lavagna in sala.', price: '',
            nameEn: 'Wines by the glass', descEn: 'A different selection every day from small producers, written on the board.' },
          { course: 'Vini', name: 'La cantina', desc: 'Bottiglie di vini naturali alle pareti: ti consigliamo quella giusta.', price: '',
            nameEn: 'The cellar', descEn: 'Natural wines on the walls: we’ll suggest the right bottle.' }
        ]
      },
      Cena: {
        courses: ['Antipasti', 'Primi', 'Secondi', 'Contorni', 'Dolci', 'Vini'],
        items: [
          { course: 'Antipasti', name: 'Selezione di formaggi', desc: '', price: '15' },
          { course: 'Antipasti', name: 'Selezione di salumi', desc: '', price: '15' },
          { course: 'Antipasti', name: 'Bruschette con alici', desc: 'Burro e limone candito.', price: '8' },
          { course: 'Antipasti', name: 'Bruschette con caprino', desc: 'Capocollo e chutney di zucca.', price: '8' },
          { course: 'Antipasti', name: 'Polpette di bollito*', desc: 'Con salsa verde.', price: '14' },
          { course: 'Antipasti', name: 'Gyoza di maiale*', desc: 'Cavolo cinese e brodo asian.', price: '14' },
          { course: 'Antipasti', name: 'Uovo crunchy', desc: 'Fonduta di grana, funghi e spinacino.', price: '12' },
          { course: 'Antipasti', name: 'Pane al burro e manzo tonnato', desc: 'Limone e capperi.', price: '16' },
          { course: 'Antipasti', name: 'Tartare di manzo', desc: 'Senape, cetriolini, demi-glace e spinacino.', price: '20' },
          { course: 'Primi', name: 'Fregola', desc: 'Broccoletti, luganega e pecorino.', price: '16' },
          { course: 'Primi', name: '“Creste di gallo”', desc: 'Ceci, baccalà e zafferano.', price: '16' },
          { course: 'Primi', name: 'Gnocco', desc: 'Zucca, nocciole, porri e caprino.', price: '16' },
          { course: 'Primi', name: 'Fettuccine al ragù di cortile', desc: '', price: '18' },
          { course: 'Secondi', name: 'Agnello alla francese', desc: 'Purè di zucca e indivia.', price: '20' },
          { course: 'Secondi', name: 'Calamaro ripieno', desc: 'Indivia glassata.', price: '20' },
          { course: 'Secondi', name: 'Maiale in agrodolce', desc: 'Con pak choi.', price: '20' },
          { course: 'Secondi', name: 'Faraona ripiena', desc: 'Purè di patate, cardoncelli e castagne.', price: '24' },
          { course: 'Contorni', name: 'Padellaccia di verdure', desc: '', price: '6' },
          { course: 'Contorni', name: 'Cicoria ripassata', desc: '', price: '6' },
          { course: 'Dolci', name: 'Tiramisù', desc: '', price: '6' },
          { course: 'Dolci', name: 'Crostata di ricotta e visciole', desc: '', price: '6' },
          { course: 'Dolci', name: 'Zuppa inglese', desc: '', price: '6' },
          { course: 'Vini', name: 'Vini al calice', desc: 'Ogni sera una selezione diversa, da piccoli produttori: scritta sulla lavagna in sala.', price: '',
            nameEn: 'Wines by the glass', descEn: 'A different selection every night from small producers, written on the board.' },
          { course: 'Vini', name: 'La cantina', desc: 'Bottiglie di vini naturali alle pareti: ti consigliamo quella giusta.', price: '',
            nameEn: 'The cellar', descEn: 'Natural wines on the walls: we’ll suggest the right bottle.' }
        ]
      }
    }
  },

  /* ---------- PRENOTAZIONE ---------- */
  booking: {
    titolo: { it: 'Prenota il tuo tavolo', en: 'Book your table' },
    intro: {
      it: 'Scegli giorno, orario e persone: la conferma arriva via email.',
      en: 'Choose day, time and guests: your confirmation arrives by email.'
    },
    sfondo: 'P1',
    /* orari proponibili (vengono mostrati solo quelli dentro l'orario di apertura del giorno) */
    times: ['12:00', '12:30', '13:00', '13:30', '14:00', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'],
    maxGuests: 10,
    giorni: 14
  },

  /* ---------- PRIVACY ---------- */
  privacy: {
    it: [
      'I dati che inserisci per prenotare (nome, telefono, email e note) sono usati da Semi di Vino solo per gestire la tua prenotazione: conferma, promemoria prima della visita e, il giorno dopo, una richiesta di recensione.',
      'I dati non vengono ceduti a terzi per fini commerciali e sono conservati solo per il tempo necessario a gestire la prenotazione. Puoi chiedere in qualsiasi momento di vedere, correggere o cancellare i tuoi dati contattando il locale al numero indicato in questa pagina.'
    ],
    en: [
      'The data you enter when booking (name, phone, email and notes) are used by Semi di Vino only to manage your reservation: confirmation, a reminder before your visit and, the day after, a request for a review.',
      'The data are not shared with third parties for marketing purposes and are kept only for the time needed to manage the booking. You may ask at any time to access, correct or delete your data by contacting the restaurant at the number shown on this page.'
    ]
  },

  /* ---------- SCRITTE DI TASTI ED ETICHETTE ---------- */
  ui: {
    salta: { it: 'Vai al contenuto', en: 'Skip to content' },
    menu: { it: 'Menu', en: 'Menu' },
    prenota: { it: 'Prenota', en: 'Book' },
    ilMenu: { it: 'Il menu', en: 'Menu' },
    lingua: { it: 'Lingua', en: 'Language' },
    aperto: { it: 'Aperto ora · fino alle {h}', en: 'Open now · until {h}' },
    apreOggi: { it: 'Oggi apre alle {h}', en: 'Opens today at {h}' },
    riapre: { it: 'Chiuso ora · riapre {g} alle {h}', en: 'Closed now · reopens {g} at {h}' },
    chiuso: { it: 'Chiuso', en: 'Closed' },
    finito: { it: 'finito', en: 'ended' },
    gira: { it: 'Gira la carta', en: 'Turn the card' },
    rigira: { it: 'Rigira la carta', en: 'Turn it back' },
    fotoApri: { it: 'Ingrandisci la foto', en: 'Enlarge photo' },
    chiudi: { it: 'Chiudi', en: 'Close' },
    prec: { it: 'Foto precedente', en: 'Previous photo' },
    succ: { it: 'Foto successiva', en: 'Next photo' },
    portate: { it: 'Portate', en: 'Courses' },
    orari: { it: 'Orari', en: 'Opening hours' },
    chiama: { it: 'Chiama', en: 'Call' },
    indicazioni: { it: 'Indicazioni', en: 'Directions' },
    recensioni: { it: 'Recensioni', en: 'Reviews' },
    giorno: { it: 'Giorno', en: 'Day' },
    oggi: { it: 'Oggi', en: 'Today' },
    domani: { it: 'Domani', en: 'Tomorrow' },
    persone: { it: 'Persone', en: 'Guests' },
    persona1: { it: 'persona', en: 'guest' },
    personeN: { it: 'persone', en: 'guests' },
    meno: { it: 'Una persona in meno', en: 'One guest fewer' },
    piu: { it: 'Una persona in più', en: 'One more guest' },
    orario: { it: 'Orario', en: 'Time' },
    nessunOrario: { it: 'Nessun orario disponibile in questo giorno.', en: 'No times available on this day.' },
    dati: { it: 'I tuoi dati', en: 'Your details' },
    nome: { it: 'Nome e cognome', en: 'Full name' },
    telefono: { it: 'Telefono', en: 'Phone' },
    email: { it: 'Email (per la conferma)', en: 'Email (for the confirmation)' },
    note: { it: 'Note: allergie, compleanno, seggiolone… (facoltativo)', en: 'Notes: allergies, birthday, high chair… (optional)' },
    consenso: { it: 'Acconsento all’uso dei miei dati per gestire la prenotazione', en: 'I agree to the use of my data to manage the booking' },
    informativa: { it: 'informativa', en: 'privacy notice' },
    conferma: { it: 'Conferma la prenotazione', en: 'Confirm booking' },
    preferisciChiamare: { it: 'Preferisci chiamare?', en: 'Prefer to call?' },
    manca: { it: 'Manca: ', en: 'Missing: ' },
    errGiorno: { it: 'il giorno', en: 'the day' },
    errOra: { it: 'l’orario', en: 'the time' },
    errNome: { it: 'il nome', en: 'your name' },
    errTel: { it: 'il telefono', en: 'your phone' },
    errEmail: { it: 'un’email valida', en: 'a valid email' },
    errPrivacy: { it: 'Accetta l’informativa sulla privacy.', en: 'Please accept the privacy notice.' },
    okTitolo: { it: 'Richiesta inviata', en: 'Request sent' },
    okTesto: {
      it: 'La pagina di conferma si è aperta in una nuova scheda. La conferma arriva via email a {e}.',
      en: 'The confirmation page has opened in a new tab. Your confirmation will arrive by email at {e}.'
    },
    okBloccata: {
      it: 'Il browser ha bloccato la nuova scheda: tocca qui sotto per completare la prenotazione.',
      en: 'Your browser blocked the new tab: tap below to complete your booking.'
    },
    okApri: { it: 'Apri la conferma', en: 'Open confirmation' },
    okNuova: { it: 'Nuova prenotazione', en: 'New booking' },
    alle: { it: 'alle', en: 'at' },
    privacy: { it: 'Privacy', en: 'Privacy' },
    su: { it: 'Torna all’inizio', en: 'Back to top' }
  }
};
