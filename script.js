// Your contact details. Fill these in and the links appear in the footer.
const contact = {
  Email: 'marco.salvato@proton.me',
  LinkedIn: 'https://www.linkedin.com/in/marco-salvato-data',  // full address, starting with https://
  GitHub: 'https://github.com/Svved',                          // full address, starting with https://
};

// Text this script writes into the page, in both languages.
const stages = [
  { by: 'code', en: 'Read the files', it: 'Leggere i file' },
  { by: 'model', en: 'Filter what matters', it: 'Filtrare ciò che conta' },
  { by: 'model', en: 'Extract with quotes', it: 'Estrarre con citazioni' },
  { by: 'code', en: 'Pick the rules that apply', it: 'Scegliere le regole applicabili' },
  { by: 'model', en: 'Judge the evidence', it: 'Valutare le evidenze' },
  { by: 'code', en: 'Check consistency', it: 'Verificare la coerenza' },
  { by: 'model', en: 'Draft the request', it: 'Redigere la richiesta' },
  { by: 'code', en: 'Build Excel and Word', it: 'Generare Excel e Word' },
];

const weights = [
  { n: 40, en: 'Non-conformities', it: 'Non conformità' },
  { n: 25, en: 'Missing documents', it: 'Documenti mancanti' },
  { n: 15, en: 'Age', it: 'Età' },
  { n: 10, en: 'CE marking', it: 'Marcatura CE' },
  { n: 10, en: 'Complexity', it: 'Complessità' },
];

// Hero demo: the caption for each field, keyed by the button's data-line.
const where = {
  hazards: { en: 'Found in section 2.2, label elements.', it: 'Trovato nella sezione 2.2, elementi dell’etichetta.' },
  cas: { en: 'Found in section 3.2, mixtures.', it: 'Trovato nella sezione 3.2, miscele.' },
  ppe: { en: 'Found in section 8.2, exposure controls.', it: 'Trovato nella sezione 8.2, controlli dell’esposizione.' },
  flash: { en: 'Found in section 9.1, physical and chemical properties.', it: 'Trovato nella sezione 9.1, proprietà fisiche e chimiche.' },
  avoid: { en: 'Found in section 10.5, incompatible materials.', it: 'Trovato nella sezione 10.5, materiali incompatibili.' },
  '': { en: 'Nothing in the sheet supports a value, so the field stays empty.', it: 'Nella scheda nulla giustifica un valore, quindi il campo resta vuoto.' },
};

const todo = { en: 'to be added', it: 'da aggiungere' };

// Italian text for the elements marked data-i18n in index.html.
// The English text stays in the HTML and is read from there.
const italian = {
  'meta.description': 'Marco Salvato sviluppa software per la sicurezza sul lavoro e la conformità ambientale: estrazione di dati dai documenti, calcolo dei rischi e generazione di report.',
  'skip': 'Vai ai progetti',
  'nav.label': 'Principale',
  'nav.projects': 'Progetti',
  'nav.method': 'Metodo',
  'nav.contact': 'Contatti',
  'nav.language': 'Lingua',

  'hero.title': 'Sviluppo strumenti che leggono i documenti sulla sicurezza e ne mostrano le fonti',
  'hero.text': 'Schede di sicurezza, dichiarazioni sugli imballaggi, valutazioni dei rischi. Il mio software estrae i dati, collega ogni valore alla riga da cui proviene e lascia vuoto il campo quando nulla lo giustifica.',
  'hero.try': 'Scegli un campo per trovarlo nella scheda',
  'field.hazards': 'Pericoli',
  'field.cas': 'Numero CAS',
  'field.ppe': 'Protezione',
  'field.ppeValue': 'Occhiali, guanti',
  'field.flash': 'Punto di infiammabilità',
  'field.avoid': 'Tenere lontano da',
  'field.avoidValue': 'Agenti ossidanti',
  'field.blank': 'Lasciato vuoto',

  'sheet.label': 'Esempio di scheda di dati di sicurezza',
  'sheet.title': 'Scheda di dati di sicurezza',
  'sheet.product': 'Detergente per superfici 20, versione 3.1',
  'sheet.sample': 'Documento di esempio',
  'sheet.s22': '<i>2.2</i> Elementi dell’etichetta',
  'sheet.flammable': 'Pittogramma: infiammabile',
  'sheet.irritant': 'Pittogramma: irritante',
  'sheet.danger': 'Pericolo',
  'sheet.hazards': 'H225 Liquido e vapori facilmente infiammabili.<br>H319 Provoca grave irritazione oculare.',
  'sheet.s32': '<i>3.2</i> Miscele',
  'sheet.cas': 'Etanolo, CAS 64-17-5, dal 60 all’80% in peso',
  'sheet.s82': '<i>8.2</i> Controlli dell’esposizione',
  'sheet.ppe': 'Occhiali di sicurezza con protezioni laterali. Guanti di protezione conformi alla EN ISO 374.',
  'sheet.s91': '<i>9.1</i> Proprietà fisiche e chimiche',
  'sheet.flash': 'Punto di infiammabilità: 17 °C, vaso chiuso',
  'sheet.s105': '<i>10.5</i> Materiali incompatibili',
  'sheet.avoid': 'Agenti ossidanti forti.',
  'sheet.s15': '<i>15</i> Informazioni sulla regolamentazione',
  'sheet.none': 'Dati non disponibili.',

  'work.title': 'Progetti',
  'work.lead': 'Strumenti in uso presso consulenti di sicurezza, ambiente e risorse umane. I nomi dei clienti sono omessi.',
  'pack.title': 'Pipeline per la conformità degli imballaggi',
  'pack.p1': 'Verifica le dichiarazioni dei fornitori rispetto al regolamento UE sugli imballaggi, (UE) 2025/40, e produce le cartelle Excel, il report Word e la richiesta di integrazioni al fornitore. Ha sostituito due flussi di lavoro basati su chat AI che ricaricavano l’intero regolamento a ogni esecuzione.',
  'pack.p2': 'Metà delle otto fasi non usa mai un modello linguistico. Il modello valuta un requisito alla volta; l’esito finale lo ricava il codice, così a parità di riscontri il risultato è sempre lo stesso.',
  'pack.keyCode': 'Solo codice',
  'pack.keyModel': 'Modello linguistico, verificato dal codice',
  'sds.title': 'Database delle schede di sicurezza',
  'sds.p1': 'Un prototipo che trasforma una cartella SharePoint piena di PDF in record consultabili. Microsoft Graph segnala solo ciò che è cambiato, così ogni sincronizzazione resta rapida, e ogni revisione si può confrontare campo per campo con la precedente.',
  'sds.p2': 'Quando un fornitore pubblica una nuova versione, la scheda torna «da verificare» finché qualcuno non la controlla.',
  'risk.title': 'Raccolta dati per il rischio chimico',
  'risk.p1': 'Prepara i dati di prodotto per MoVaRisCh, metodo italiano per la valutazione del rischio chimico. Le regole estraggono ciò che possono e una sola chiamata al modello compila i campi descrittivi.',
  'risk.p2': 'Può funzionare interamente con un modello locale, così i documenti non devono mai uscire dal computer. L’utente conferma ogni record con il PDF originale accanto.',
  'machines.title': 'Indice di priorità delle macchine',
  'machines.p': 'Converte i vecchi registri macchine in Excel in un modello 2026 conforme al Regolamento (UE) 2023/1230, poi assegna a ogni macchina un punteggio da 0 a 100 per affrontare prima gli interventi più urgenti. I colleghi lo usano come un normale programma Windows.',
  'machines.caption': 'Come si compone il punteggio di una macchina',
  'stress.title': 'Calcolatore dello stress lavoro-correlato',
  'stress.p': 'Applica il metodo INAIL alle liste di controllo compilate e redige in Word la valutazione completa del rischio, con un indicatore per ogni risultato e le risposte dettagliate in allegato. Funziona offline sul PC del consulente.',
  'cv.title': 'Database dei CV dei consulenti',
  'cv.p': 'Importa fino a 500 CV alla volta, ne estrae contatti, competenze e foto e unisce i duplicati tenendo il record più completo. Le risorse umane possono filtrare l’elenco e poi confrontare fino a tre persone affiancate.',

  'method.title': 'Come uso l’AI dove gli errori costano',
  'method.code': 'Prima il codice',
  'method.codeText': 'Date, soglie, duplicati e calcoli li gestisce il codice tradizionale. Eseguirlo non costa nulla e dà sempre la stessa risposta.',
  'method.source': 'Ogni valore ha una fonte',
  'method.sourceText': 'Il modello deve citare il passaggio che ha usato. Il programma cerca poi quella citazione nel documento e scarta il valore se non la trova.',
  'method.empty': 'Meglio vuoto che sbagliato',
  'method.emptyText': 'Un valore mancante si nota e si corregge facilmente. Uno inventato ma plausibile finisce in una relazione firmata.',
  'method.person': 'L’ultima parola spetta a una persona',
  'method.personText': 'I dati estratti restano segnati come non verificati finché qualcuno non li ha confrontati con l’originale.',
  'method.tests': 'test automatici scritti per cinque di questi progetti, di cui 345 solo per la pipeline degli imballaggi.',

  'contact.title': 'Hai una pila di documenti che qualcuno legge ancora a mano?',
  'contact.text': 'Dimmi cosa contengono e cosa ti serve ricavarne.',
};

const $ = (id) => document.getElementById(id);
const fields = [...document.querySelectorAll('#fields button')];
const lines = [...document.querySelectorAll('[data-src]')];
const switches = [...document.querySelectorAll('.lang button')];
const translatable = [...document.querySelectorAll('[data-i18n]')];

// An element's text, or the attribute named in data-i18n-attr.
function read(el) {
  return el.dataset.i18nAttr ? el.getAttribute(el.dataset.i18nAttr) : el.innerHTML;
}
function write(el, value) {
  if (el.dataset.i18nAttr) el.setAttribute(el.dataset.i18nAttr, value);
  else el.innerHTML = value;
}
const english = new Map(translatable.map((el) => [el, read(el)]));

let lang = 'en';
let picked = 'cas';

// Hero demo: choosing a field marks the line it was read from.
function show(key) {
  picked = key;
  fields.forEach((b) => b.setAttribute('aria-pressed', b.dataset.line === key));
  lines.forEach((l) => l.classList.toggle('on', l.dataset.src === key));
  $('found').textContent = where[key][lang];
}

function render() {
  $('stages').innerHTML = stages
    .map((s) => `<li class="${s.by}">${s[lang]}</li>`).join('');

  const top = Math.max(...weights.map((w) => w.n));
  $('weights').innerHTML = weights
    .map((w) => `<div class="row"><span>${w[lang]}</span><div><i style="width:${w.n / top * 100}%"></i></div><b>${w.n}%</b></div>`).join('');

  $('links').replaceChildren(...Object.entries(contact).map(([label, value]) => {
    const li = document.createElement('li');
    if (value) {
      const a = document.createElement('a');
      a.href = label === 'Email' ? `mailto:${value}` : value;
      a.textContent = label === 'Email' ? value : label;
      li.append(a);
    } else {
      li.className = 'todo';
      li.textContent = `${label}: ${todo[lang]}`;
    }
    return li;
  }));
}

function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  for (const el of translatable) {
    write(el, lang === 'it' ? italian[el.dataset.i18n] ?? english.get(el) : english.get(el));
  }
  switches.forEach((b) => b.setAttribute('aria-pressed', b.lang === lang));
  render();
  show(picked);
}

// Keep the choice for the next visit, and keep a ?lang= address in step with it.
function remember(next) {
  try {
    localStorage.setItem('lang', next);
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      history.replaceState(null, '', url);
    }
  } catch { /* storage or history unavailable: the switch still works for this visit */ }
}

function startLang() {
  const supported = ['en', 'it'];
  const asked = new URLSearchParams(location.search).get('lang');
  if (supported.includes(asked)) return asked;
  try {
    const saved = localStorage.getItem('lang');
    if (supported.includes(saved)) return saved;
  } catch { /* storage unavailable */ }
  return 'en';
}

fields.forEach((b) => b.addEventListener('click', () => show(b.dataset.line)));
switches.forEach((b) => b.addEventListener('click', () => {
  setLang(b.lang);
  remember(b.lang);
}));
setLang(startLang());
$('year').textContent = new Date().getFullYear();
