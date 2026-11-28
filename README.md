# Semi di Vino · sito

Sito statico: basta caricare questa cartella così com'è (index.html, i 4 file .js/.css e la cartella media/).
Funziona su GitHub Pages, Netlify, Vercel o qualsiasi hosting statico.

- Testi, orari, contatti e indirizzo delle prenotazioni: `config.js` e `sv2-config.js`.
- Il link delle prenotazioni (Google Apps Script) è in `config.js`, voce `bookingUrl`.
  È un indirizzo pubblico per sua natura: chi visita il sito lo deve poter chiamare. La sicurezza va messa
  dentro lo script Google (controllo dei dati, limite di richieste), non nascondendo il link.
- Le immagini sono file separati in `media/`: non vanno incollate dentro il codice.
