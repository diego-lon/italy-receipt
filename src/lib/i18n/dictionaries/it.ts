import type { Dictionary } from "./en";

const it: Dictionary = {
  meta: {
    homeTitle: "Ricevuta prestazione occasionale: modulo PDF gratis | ItalyReceipt",
    homeDescription:
      "Genera gratis la ricevuta per prestazione occasionale in PDF: modulo con calcolo ritenuta d'acconto 20%, INPS oltre € 5.000 e marca da bollo € 2. Senza registrazione.",
    guidesTitle: "Guide alla prestazione occasionale senza Partita IVA",
    guidesDescription:
      "Guide chiare e aggiornate sulla prestazione occasionale: ricevuta, ritenuta d'acconto, soglia INPS di € 5.000, marca da bollo e regole per gli stranieri.",
    notFoundTitle: "Pagina non trovata",
    ogAlt: "ItalyReceipt — Ricevute per prestazione occasionale fatte come si deve",
  },
  common: {
    skipToContent: "Vai al contenuto",
    language: "Lingua",
    openMenu: "Apri il menu",
    close: "Chiudi",
    home: "Home",
    menu: "Menu",
    mainNav: "Navigazione principale",
    breadcrumb: "Percorso di navigazione",
  },
  nav: {
    generator: "Generatore",
    guides: "Guide",
    faq: "FAQ",
    privacy: "Privacy e cookie",
    cookieSettings: "Impostazioni cookie",
    support: "Offrimi un caffè",
    cta: "Crea ricevuta",
  },
  hero: {
    badge: "Aggiornato alle regole 2026",
    title: "Ricevute per prestazione occasionale, *fatte come si deve*",
    subtitle:
      "Compila online il *modulo di ricevuta per prestazione occasionale* e scarica un PDF pronto da firmare. Ritenuta d'acconto del 20%, INPS e marca da bollo vengono calcolati in automatico: gratis, senza registrazione, e i tuoi dati non lasciano mai il browser.",
    cta: "Crea la tua ricevuta",
    secondaryCta: "Leggi le guide",
    trust: ["100% gratis", "Senza registrazione", "Dati solo sul tuo dispositivo", "PDF bilingue"],
  },
  generator: {
    title: "Generatore di ricevute",
    subtitle: "Compila il modello qui sotto: ritenuta d'acconto, INPS e bollo si calcolano mentre scrivi.",
    privacyNote:
      "Tutto resta in questo browser. I tuoi dati vengono salvati in locale, così non devi inserirli di nuovo.",
    clearData: "Cancella dati salvati",
    clearConfirmTitle: "Eliminare i dati salvati?",
    clearConfirmText:
      "Verranno rimossi tutti i dati salvati in questo browser (i tuoi, quelli del committente, gli importi e i dati di pagamento).",
    clearConfirmButton: "Elimina tutto",
    cancel: "Annulla",
    cleared: "Dati salvati eliminati",
    newReceipt: "Nuova ricevuta",
    newReceiptDone: "Nuova ricevuta pronta: i tuoi dati sono stati mantenuti e il numero è passato al successivo.",
    optional: "facoltativo",
    sections: {
      provider: { title: "I tuoi dati", description: "Chi ha svolto il lavoro ed emette la ricevuta." },
      client: { title: "Il committente", description: "Chi ti paga." },
      work: { title: "Lavoro e importi", description: "Descrivi il lavoro e indica l'importo lordo di ogni riga." },
      taxes: {
        title: "Imposte e contributi",
        description: "Applicati in automatico in base al tipo di committente. Modifica solo ciò che ti riguarda.",
      },
      payment: { title: "Pagamento e note", description: "Come deve pagarti il committente." },
    },
    fields: {
      fullName: "Nome e cognome",
      fullNamePlaceholder: "Mario Rossi",
      taxCode: "Codice fiscale",
      taxCodePlaceholder: "RSSMRA80A01H501U",
      taxCodeHelp: "Il tuo codice fiscale di 16 caratteri. Se sei straniero, puoi richiederlo all'Agenzia delle Entrate.",
      address: "Indirizzo",
      addressPlaceholder: "Via Roma 1\n20121 Milano (MI)",
      nonResident: "Non sono fiscalmente residente in Italia",
      nonResidentHelp:
        "Ai non residenti le aziende italiane trattengono il 30% a titolo d'imposta, salvo convenzione contro le doppie imposizioni.",
      clientType: "Tipo di committente",
      clientTypes: {
        "it-business": {
          label: "Azienda italiana",
          description: "Società, associazione o professionista con Partita IVA. Applica la ritenuta.",
        },
        "it-private": {
          label: "Privato",
          description: "Una persona, oppure un'attività in regime forfettario che non applica la ritenuta.",
        },
        foreign: {
          label: "Cliente estero",
          description: "Ha sede all'estero e nessuna presenza fiscale in Italia.",
        },
      },
      clientName: "Nome o ragione sociale",
      clientNamePlaceholder: "Rossi Design S.r.l.",
      clientTaxCode: "Codice fiscale o Partita IVA",
      clientTaxCodeForeign: "ID fiscale o partita IVA estera",
      clientTaxCodePlaceholder: "IT01234567890",
      clientAddress: "Indirizzo",
      clientAddressPlaceholder: "Corso Italia 10\n00198 Roma (RM)",
      receiptNumber: "N. ricevuta",
      receiptNumberPlaceholder: "1/2026",
      date: "Data",
      place: "Luogo",
      placePlaceholder: "Milano",
      itemDescription: "Descrizione",
      itemDescriptionPlaceholder: "Realizzazione del logo per la campagna di primavera",
      itemAmount: "Importo lordo",
      addItem: "Aggiungi riga",
      removeItem: "Rimuovi riga",
      priorYearGross: "Già incassato quest'anno da lavoro occasionale",
      priorYearGrossHelp:
        "Totale lordo da tutti i committenti dal 1° gennaio, esclusa questa ricevuta. Serve per la soglia INPS di € 5.000.",
      inpsReduced: "Sono in pensione o ho già un'altra previdenza obbligatoria",
      inpsReducedHelp: "Aliquota INPS del 24% invece del 33,72% (ad es. se sei anche lavoratore dipendente).",
      stampCharged: "Addebita il bollo da € 2 al committente",
      stampChargedHelp: "L'importo si aggiunge al totale e non è soggetto a ritenuta.",
      stampId: "Identificativo marca da bollo",
      stampIdPlaceholder: "14 cifre stampate sulla marca da bollo",
      customRate: "Ritenuta personalizzata (%)",
      customRatePlaceholder: "Automatica",
      customRateHelp:
        "Solo se ti si applica un'aliquota diversa (ad es. 0% per i non residenti in base a una convenzione contro le doppie imposizioni). Lascia vuoto per l'aliquota automatica.",
      paymentMethod: "Modalità di pagamento",
      paymentMethods: { bank: "Bonifico bancario", cash: "Contanti", paypal: "PayPal", other: "Altro" },
      paymentDetails: "Dati per il pagamento",
      paymentDetailsPlaceholders: {
        bank: "IBAN IT60 X054 2811 1010 0000 0123 456",
        cash: "",
        paypal: "nome@example.com",
        other: "ad es. Satispay, assegno…",
      },
      notes: "Note",
      notesPlaceholder: "Altro da stampare sulla ricevuta",
      pdfLanguage: "Lingua del PDF",
    },
    advanced: "Opzioni avanzate",
    summary: {
      title: "Riepilogo",
      gross: "Compenso lordo",
      withholding: "Ritenuta d'acconto {rate}",
      withholdingFinal: "Ritenuta a titolo d'imposta {rate}",
      noWithholding: "Ritenuta",
      none: "nessuna",
      inpsWorker: "INPS a tuo carico (1/3)",
      stamp: "Bollo addebitato al committente",
      net: "Ricevi",
      clientCost: "Costo totale per il committente",
      clientInps: "di cui {amount} di INPS a carico del committente",
      reasons: {
        "business-resident":
          "Il committente trattiene il 20% come ritenuta d'acconto e lo versa allo Stato per conto tuo.",
        "business-non-resident":
          "Come non residente subisci una ritenuta del 30% a titolo d'imposta, salvo convenzione contro le doppie imposizioni.",
        "private-client":
          "I privati non applicano la ritenuta: ricevi l'intero importo e lo indichi nella dichiarazione dei redditi.",
        "foreign-client":
          "I committenti esteri non applicano la ritenuta italiana: se sei residente in Italia, indica il reddito nella dichiarazione dei redditi.",
        "custom-rate": "Viene applicata la ritenuta personalizzata impostata nelle opzioni avanzate.",
      },
      inpsBelow: "Quest'anno mancano {amount} alla soglia INPS dei 5.000 euro.",
      inpsAbove:
        "Quest'anno hai superato i 5.000 euro: INPS al {rate} su {base}. Iscriviti alla Gestione Separata INPS e avvisa il committente.",
      inpsAboveOtherClient:
        "Quest'anno hai superato i 5.000 euro: potrebbero essere dovuti contributi INPS. Verifica con un CAF o un commercialista.",
      stampRequired: "Serve il bollo da € 2: applica la marca da bollo sull'originale.",
      stampNotRequired: "Bollo non dovuto (fino a € 77,47).",
    },
    reverse: {
      trigger: "Parti dal netto",
      title: "Calcola il lordo dal netto",
      description: "Inserisci quanto vuoi ricevere e calcoliamo il lordo da indicare in ricevuta.",
      target: "Netto desiderato",
      result: "Lordo in ricevuta",
      inexact: "Il più vicino possibile: {net} netti.",
      apply: "Usa questo importo",
      applied: "Importo lordo aggiornato",
    },
    actions: {
      download: "Scarica PDF",
      preview: "Anteprima",
      generating: "Generazione…",
    },
    validation: {
      title: "Mancano alcuni dati",
      providerName: "Inserisci nome e cognome",
      clientName: "Inserisci il nome del committente",
      items: "Aggiungi almeno una riga con un importo valido",
      amount: "Inserisci un importo valido, ad es. 1250,00",
      percent: "Inserisci una percentuale tra 0 e 100",
      description: "Descrivi il lavoro svolto",
    },
    toasts: {
      ready: "Il tuo PDF è pronto",
      error: "Impossibile generare il PDF. Riprova.",
      popupBlocked: "Il browser ha bloccato l'anteprima. Consenti i pop-up o usa Scarica PDF.",
    },
    mobileBar: { net: "Ricevi", cta: "Scarica PDF" },
  },
  pdfLanguages: {
    it: "Italiano",
    en: "Inglese",
    es: "Spagnolo",
    fr: "Francese",
    de: "Tedesco",
    "it+en": "Italiano + inglese",
    "it+es": "Italiano + spagnolo",
    "it+fr": "Italiano + francese",
    "it+de": "Italiano + tedesco",
  },
  support: {
    title: "ItalyReceipt ti ha fatto risparmiare tempo?",
    text: "È gratis e si sostiene con la pubblicità. Se ti è stato utile, puoi offrirmi un caffè.",
    button: "Offrimi un caffè",
  },
  howItWorks: {
    title: "Come funziona",
    subtitle: "Dal foglio bianco alla ricevuta firmata in tre passaggi.",
    steps: [
      {
        title: "Inserisci i dati",
        text: "I tuoi, quelli del committente e il lavoro svolto. Tutto viene salvato solo nel tuo browser.",
      },
      {
        title: "Controlla i conti",
        text: "Ritenuta d'acconto, INPS oltre € 5.000 e marca da bollo calcolati in tempo reale con le regole 2026.",
      },
      {
        title: "Scarica il PDF",
        text: "Pronto da firmare e inviare, in italiano o bilingue, con tutte le diciture obbligatorie.",
      },
    ],
  },
  personas: {
    title: "Pensato per",
    subtitle: "Chiunque venga pagato per un lavoro occasionale senza Partita IVA.",
    items: [
      {
        title: "Freelance e creativi",
        text: "Designer, traduttori, fotografi e sviluppatori che svolgono un incarico occasionale.",
      },
      {
        title: "Studenti e lavoretti",
        text: "Ripetizioni, eventi, accoglienza, piccoli lavori: fatti pagare in regola fin dal primo incarico.",
      },
      {
        title: "Stranieri e non residenti",
        text: "PDF bilingui e regole chiare per lavoratori stranieri e committenti esteri.",
      },
      {
        title: "Aziende e associazioni",
        text: "Ti serve un collaboratore occasionale? Mandalo qui per una ricevuta con la ritenuta giusta.",
      },
    ],
  },
  guidesSection: {
    title: "Guide",
    subtitle: "Risposte chiare alle domande che si fanno tutti.",
    readGuide: "Leggi la guida",
    allGuides: "Tutte le guide",
  },
  faq: {
    title: "Domande frequenti",
    items: [
      {
        q: "Che cos'è una ricevuta per prestazione occasionale?",
        a: "È il documento fiscale che rilasci quando vieni pagato per un incarico di lavoro autonomo occasionale senza Partita IVA (art. 2222 c.c. e art. 67, c. 1, lett. l, TUIR). Attesta i soggetti coinvolti, l'attività svolta, il compenso lordo, l'eventuale ritenuta e il netto incassato: scopri chi può usarla nella [guida per lavorare senza Partita IVA](/it/lavorare-senza-partita-iva/).",
      },
      {
        q: "Come si compila una ricevuta per prestazione occasionale e quali dati deve contenere?",
        a: "Deve riportare numero progressivo e data, i tuoi dati con codice fiscale, i dati del committente (codice fiscale o P. IVA), descrizione puntuale del lavoro, compenso lordo e netto, esclusione IVA (art. 5 D.P.R. 633/1972), dichiarazione sulla soglia INPS dei € 5.000, modalità di pagamento e firma. Segui tutti i passaggi su [come fare la ricevuta per prestazione occasionale](/it/come-fare-ricevuta-prestazione-occasionale/).",
      },
      {
        q: "Qual è la differenza tra modulo, fac-simile di ricevuta e fattura?",
        a: "La fattura (oggi elettronica tramite SDI) può essere emessa solo da chi possiede la Partita IVA; chi svolge lavoro occasionale emette invece una ricevuta di pagamento fuori campo IVA. Il fac-simile mostra un esempio già compilato, mentre il modulo è la struttura pronta da riempire: trovi entrambi nel nostro [fac-simile e modulo di ricevuta](/it/fac-simile-ricevuta-prestazione-occasionale/).",
      },
      {
        q: "È possibile generare una ricevuta senza Partita IVA?",
        a: "Sì, purché la prestazione sia realmente occasionale, cioè sporadica, non abituale, non continuativa e priva di organizzazione professionale. Se invece lavori con regolarità o in modo continuativo, l'apertura della Partita IVA è obbligatoria a prescindere dall'importo incassato.",
      },
      {
        q: "Come funziona la ritenuta d'acconto del 20% e quando va applicata?",
        a: "Si applica quando il committente è un sostituto d'imposta italiano (azienda, ente, associazione o professionista con P. IVA ordinaria): trattiene il 20% dal compenso lordo e lo versa allo Stato con F24 come anticipo sulla tua IRPEF. Non si applica (0%) se il cliente è un privato cittadino, un forfettario o un soggetto estero senza sede in Italia. Ai non residenti pagati da aziende italiane per lavori svolti in Italia si applica il 30% a titolo d'imposta, salvo convenzione bilaterale.",
      },
      {
        q: "Come si calcola l'importo netto da ricevere (o il lordo partendo dal netto)?",
        a: "Sotto € 5.000 annui con un'azienda italiana sottrai il 20% di ritenuta dal lordo: su € 1.000 lordi incassi € 800 netti. Se hai pattuito il netto in tasca, dividi per 0,80 (€ 800 / 0,80 = € 1.000 lordi) oppure usa il pulsante “Parti dal netto” integrato nel generatore.",
      },
      {
        q: "Cosa succede quando si supera la soglia annua di € 5.000 per i contributi INPS?",
        a: "€ 5.000 non è un limite massimo di reddito né una fascia esentasse (l'IRPEF è dovuta dal primo euro), ma la soglia annua della Gestione Separata INPS sommata su tutti i committenti per cassa. Solo sulla parte eccedente € 5.000 sono dovuti i contributi (33,72% nel 2026, o 24% se hai già altra previdenza obbligatoria), per 2/3 a carico del committente e per 1/3 trattenuto in ricevuta: leggi la guida sul [limite dei 5.000 euro](/it/limite-5000-euro-prestazione-occasionale/).",
      },
      {
        q: "Quando serve la marca da bollo da € 2?",
        a: "È obbligatoria quando il compenso lordo supera € 77,47. Acquista un contrassegno da € 2 con data pari o antecedente a quella della ricevuta, applicalo sull'originale e riporta il codice di 14 cifre sul documento; puoi addebitare i € 2 al committente fuori ritenuta.",
      },
      {
        q: "Esiste un'alternativa digitale gratuita al blocchetto delle ricevute cartaceo?",
        a: "Sì: non è obbligatorio usare i blocchetti prestampati da cartoleria. Un PDF numerato progressivamente con tutte le diciture di legge ha pieno valore; il foglio cartaceo originale serve solo per incollare materialmente la marca da bollo fisica da € 2 sopra € 77,47.",
      },
      {
        q: "Anche stranieri e non residenti possono emettere ricevuta con ItalyReceipt?",
        a: "Sì, basta possedere un codice fiscale italiano (e un permesso di soggiorno abilitante al lavoro per i cittadini extra-UE in Italia). Il generatore gestisce non residenti al 30%, esenzioni da convenzione, clienti esteri e PDF bilingui: approfondisci nella guida su [prestazione occasionale per stranieri e non residenti](/it/prestazione-occasionale-stranieri-non-residenti/).",
      },
      {
        q: "Posso scaricare la ricevuta in PDF gratuitamente e i miei dati sono al sicuro?",
        a: "Sì, la creazione e il download del PDF sono gratuiti al 100% e senza registrazione. Tutto avviene nel tuo browser: nomi, codici fiscali, importi e IBAN restano solo nella memoria locale del dispositivo e non vengono mai inviati a nessun server, come illustrato nell'[informativa privacy](/it/privacy/).",
      },
      {
        q: "ItalyReceipt sostituisce il commercialista e devo firmare la ricevuta?",
        a: "No: ItalyReceipt genera un modello di ricevuta sulla base delle regole generali e non sostituisce la consulenza di un commercialista o di un CAF. Ricorda sempre di firmare la ricevuta (a mano o con firma digitale), inviarla al committente e conservarne copia con la prova del pagamento per almeno cinque anni.",
      },
    ],
  },
  guidePage: {
    updated: "Aggiornato",
    minRead: "{min} min di lettura",
    related: "Continua a leggere",
    onThisPage: "In questa pagina",
    endCtaTitle: "Vuoi creare la tua ricevuta?",
    endCtaText: "Ritenuta, INPS e marca da bollo calcolati per te. Gratis, privato e con PDF bilingue.",
    endCtaButton: "Apri il generatore",
    inlineCtaTitle: "Niente calcoli a mano",
    inlineCtaText: "Il nostro generatore gratuito applica queste regole al posto tuo e crea un PDF pronto da firmare.",
    inlineCtaButton: "Crea la mia ricevuta",
    callouts: { info: "Buono a sapersi", tip: "Consiglio", warning: "Attenzione", example: "Esempio" },
  },
  guidesIndex: {
    title: "Guide per lavorare senza Partita IVA",
    subtitle: "Tutto sulla prestazione occasionale, spiegato in modo semplice e sempre aggiornato.",
  },
  consent: {
    title: "Cookie, solo se sei d'accordo",
    text: "Vorremmo usare cookie di statistica (Google Analytics) e pubblicitari (Google AdSense), che permettono a ItalyReceipt di restare gratuito. Il generatore funziona anche senza, e puoi cambiare la tua scelta in qualsiasi momento da “Impostazioni cookie”.",
    accept: "Accetta tutti",
    reject: "Rifiuta tutti",
    customize: "Personalizza",
    save: "Salva le scelte",
    settingsTitle: "Impostazioni cookie",
    alwaysOn: "Sempre attivi",
    categories: {
      necessary: {
        title: "Strettamente necessari",
        text: "Ricordano la tua scelta sul consenso e i dati che inserisci nel generatore, salvati solo nel tuo browser.",
      },
      analytics: {
        title: "Statistiche",
        text: "Google Analytics ci dice quali pagine sono utili. Nulla di ciò che scrivi nel generatore viene mai inviato.",
      },
      ads: {
        title: "Pubblicità",
        text: "Google AdSense mostra gli annunci che mantengono gratuito il sito. Con il tuo consenso, gli annunci possono essere personalizzati.",
      },
    },
    privacyLink: "Leggi l'informativa privacy",
  },
  footer: {
    tagline: "Ricevute gratuite per prestazioni occasionali in Italia.",
    disclaimer:
      "ItalyReceipt offre informazioni generali e un generatore di documenti. Non è una consulenza fiscale o legale: verifica la tua situazione con un commercialista o un CAF.",
    product: "Prodotto",
    resources: "Guide",
    legal: "Note legali",
    rulesReviewed: "Regole fiscali verificate il {date}",
    rights: "© {year} ItalyReceipt",
  },
  notFound: {
    title: "Pagina non trovata",
    text: "La pagina che cerchi non esiste o è stata spostata.",
    back: "Torna al generatore",
  },
};

export default it;
