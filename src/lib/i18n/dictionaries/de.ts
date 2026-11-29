import type { Dictionary } from "./en";

const de: Dictionary = {
  meta: {
    homeTitle: "Quittung für Prestazione occasionale: Gratis-PDF | ItalyReceipt",
    homeDescription:
      "Quittung für Prestazione occasionale in Minuten erstellen: 20 % Quellensteuer, INPS über 5.000 €, 2 € Stempelsteuer, zweisprachiges PDF. Kostenlos und privat.",
    guidesTitle: "Ratgeber: In Italien arbeiten ohne Partita IVA",
    guidesDescription:
      "Verständliche, aktuelle Ratgeber zur Prestazione occasionale: Quittungen, Quellensteuer, die INPS-Schwelle von 5.000 €, Stempelsteuer und Regeln für Ausländer.",
    notFoundTitle: "Seite nicht gefunden",
    ogAlt: "ItalyReceipt – Quittungen für Gelegenheitsarbeit in Italien, aber richtig",
  },
  common: {
    skipToContent: "Zum Inhalt springen",
    language: "Sprache",
    openMenu: "Menü öffnen",
    close: "Schließen",
    home: "Startseite",
    menu: "Menü",
    mainNav: "Hauptnavigation",
    breadcrumb: "Brotkrümelnavigation",
  },
  nav: {
    generator: "Generator",
    guides: "Ratgeber",
    faq: "FAQ",
    privacy: "Datenschutz & Cookies",
    cookieSettings: "Cookie-Einstellungen",
    support: "Kaffee spendieren",
    cta: "Quittung erstellen",
  },
  hero: {
    badge: "Aktualisiert für 2026",
    title: "Quittungen für Gelegenheitsarbeit in Italien – *aber richtig*",
    subtitle:
      "Erstelle in wenigen Minuten eine unterschriftsreife *ricevuta per prestazione occasionale*. Quellensteuer, INPS und Stempelsteuer werden für dich berechnet – kostenlos, ohne Anmeldung, und deine Daten verlassen nie deinen Browser.",
    cta: "Jetzt Quittung erstellen",
    secondaryCta: "Zu den Ratgebern",
    trust: ["100 % kostenlos", "Ohne Anmeldung", "Daten bleiben auf deinem Gerät", "Zweisprachiges PDF"],
  },
  generator: {
    title: "Quittungsgenerator",
    subtitle: "Füll die Angaben aus – die Steuern werden direkt beim Tippen berechnet.",
    privacyNote:
      "Alles bleibt in diesem Browser. Deine Angaben werden lokal gespeichert, damit du sie nicht noch einmal eingeben musst.",
    clearData: "Gespeicherte Daten löschen",
    clearConfirmTitle: "Gespeicherte Daten löschen?",
    clearConfirmText:
      "Damit werden alle in diesem Browser gespeicherten Angaben entfernt (deine Daten, Auftraggeber, Beträge und Zahlungsdaten).",
    clearConfirmButton: "Alles löschen",
    cancel: "Abbrechen",
    cleared: "Gespeicherte Daten gelöscht",
    newReceipt: "Neue Quittung",
    newReceiptDone: "Bereit für eine neue Quittung: Deine Angaben bleiben erhalten, die Nummer wurde hochgezählt.",
    optional: "optional",
    sections: {
      provider: {
        title: "Deine Daten",
        description: "Die Person, die die Leistung erbracht hat und die Quittung ausstellt.",
      },
      client: { title: "Dein Auftraggeber", description: "Wer dich bezahlt." },
      work: {
        title: "Leistung und Beträge",
        description: "Beschreibe die Leistung und gib für jede Zeile den Bruttobetrag an.",
      },
      taxes: {
        title: "Steuern und Beiträge",
        description:
          "Werden automatisch je nach Art des Auftraggebers angewendet. Passe nur an, was auf dich zutrifft.",
      },
      payment: { title: "Zahlung und Hinweise", description: "Wie dich dein Auftraggeber bezahlen soll." },
    },
    fields: {
      fullName: "Vor- und Nachname",
      fullNamePlaceholder: "Mario Rossi",
      taxCode: "Codice fiscale",
      taxCodePlaceholder: "RSSMRA80A01H501U",
      taxCodeHelp:
        "Deine 16-stellige italienische Steuernummer. Ausländer können sie bei der Agenzia delle Entrate beantragen.",
      address: "Adresse",
      addressPlaceholder: "Via Roma 1\n20121 Milano (MI)",
      nonResident: "Ich bin nicht in Italien steuerlich ansässig",
      nonResidentHelp:
        "Italienische Unternehmen behalten bei Nichtansässigen 30 % als abgeltende Quellensteuer ein, sofern kein Doppelbesteuerungsabkommen greift.",
      clientType: "Art des Auftraggebers",
      clientTypes: {
        "it-business": {
          label: "Unternehmen in Italien",
          description: "Gesellschaft, Verein oder Freiberufler mit USt-IdNr. Behält Steuer ein.",
        },
        "it-private": {
          label: "Privatperson",
          description: "Eine Person oder ein Betrieb mit Pauschalregelung (forfettario), der nichts einbehält.",
        },
        foreign: {
          label: "Auftraggeber im Ausland",
          description: "Sitz außerhalb Italiens, ohne steuerliche Präsenz in Italien.",
        },
      },
      clientName: "Name oder Firma",
      clientNamePlaceholder: "Rossi Design S.r.l.",
      clientTaxCode: "Codice fiscale oder USt-IdNr.",
      clientTaxCodeForeign: "Steuernummer oder USt-IdNr.",
      clientTaxCodePlaceholder: "IT01234567890",
      clientAddress: "Adresse",
      clientAddressPlaceholder: "Corso Italia 10\n00198 Roma (RM)",
      receiptNumber: "Quittungsnr.",
      receiptNumberPlaceholder: "1/2026",
      date: "Datum",
      place: "Ort",
      placePlaceholder: "Milano",
      itemDescription: "Beschreibung",
      itemDescriptionPlaceholder: "Logodesign für die Frühjahrskampagne",
      itemAmount: "Bruttobetrag",
      addItem: "Zeile hinzufügen",
      removeItem: "Zeile entfernen",
      priorYearGross: "Dieses Jahr bereits aus Gelegenheitsarbeit erhalten",
      priorYearGrossHelp:
        "Bruttosumme von allen Auftraggebern seit dem 1. Januar, ohne diese Quittung. Nötig für die INPS-Schwelle von 5.000 €.",
      inpsReduced: "Ich bin in Rente oder schon anderweitig pflichtversichert",
      inpsReducedHelp: "INPS-Satz 24 % statt 33,72 % (z. B. wenn du auch angestellt bist).",
      stampCharged: "2 € Stempelsteuer dem Auftraggeber berechnen",
      stampChargedHelp: "Der Betrag kommt zur Summe hinzu und unterliegt nicht der Quellensteuer.",
      stampId: "Nummer der Stempelmarke",
      stampIdPlaceholder: "14 Ziffern auf der Marca da bollo",
      customRate: "Eigener Quellensteuersatz (%)",
      customRatePlaceholder: "Automatisch",
      customRateHelp:
        "Nur wenn für dich ein anderer Satz gilt (z. B. 0 % nach einem Doppelbesteuerungsabkommen für Nichtansässige). Leer lassen für den automatischen Satz.",
      paymentMethod: "Zahlungsart",
      paymentMethods: { bank: "Banküberweisung", cash: "Barzahlung", paypal: "PayPal", other: "Sonstiges" },
      paymentDetails: "Zahlungsdaten",
      paymentDetailsPlaceholders: {
        bank: "IBAN IT60 X054 2811 1010 0000 0123 456",
        cash: "",
        paypal: "name@example.com",
        other: "z. B. Satispay, Scheck…",
      },
      notes: "Hinweise",
      notesPlaceholder: "Alles, was sonst noch auf der Quittung stehen soll",
      pdfLanguage: "PDF-Sprache",
    },
    advanced: "Erweiterte Optionen",
    summary: {
      title: "Übersicht",
      gross: "Bruttobetrag",
      withholding: "Quellensteuer {rate}",
      withholdingFinal: "Abgeltende Quellensteuer {rate}",
      noWithholding: "Quellensteuer",
      none: "keine",
      inpsWorker: "INPS, dein Anteil (1/3)",
      stamp: "Weiterberechnete Stempelsteuer",
      net: "Du erhältst",
      clientCost: "Gesamtkosten für den Auftraggeber",
      clientInps: "inkl. {amount} INPS-Anteil des Auftraggebers",
      reasons: {
        "business-resident":
          "Dein Auftraggeber behält 20 % Quellensteuer ein (Ritenuta d'acconto) und führt sie für dich an den Staat ab.",
        "business-non-resident":
          "Da du nicht in Italien ansässig bist, werden 30 % als abgeltende Quellensteuer einbehalten, sofern kein Doppelbesteuerungsabkommen greift.",
        "private-client":
          "Privatpersonen behalten keine Steuer ein: Du erhältst den vollen Betrag und gibst ihn in deiner Steuererklärung an.",
        "foreign-client":
          "Ausländische Auftraggeber behalten keine italienische Steuer ein: Bist du in Italien ansässig, gib die Einkünfte in deiner Steuererklärung an.",
        "custom-rate": "Es gilt der eigene Quellensteuersatz aus den erweiterten Optionen.",
      },
      inpsBelow: "Noch {amount} bis zur INPS-Schwelle von 5.000 € in diesem Jahr.",
      inpsAbove:
        "Über 5.000 € in diesem Jahr: INPS {rate} auf {base}. Melde dich bei der INPS Gestione Separata an und informiere deinen Auftraggeber.",
      inpsAboveOtherClient:
        "Über 5.000 € in diesem Jahr: Es können INPS-Beiträge anfallen. Frag bei einem CAF oder Commercialista nach.",
      stampRequired: "2 € Stempelsteuer fällig: Klebe eine Marca da bollo auf das Original.",
      stampNotRequired: "Keine Stempelsteuer nötig (bis 77,47 €).",
    },
    reverse: {
      trigger: "Vom Nettobetrag ausgehen",
      title: "Vom Netto zurückrechnen",
      description:
        "Gib den Betrag ein, den du erhalten möchtest, und wir berechnen den Bruttobetrag für die Quittung.",
      target: "Gewünschter Nettobetrag",
      result: "Brutto für die Quittung",
      inexact: "Nächstmöglicher Wert: {net} netto.",
      apply: "Betrag übernehmen",
      applied: "Bruttobetrag aktualisiert",
    },
    actions: {
      download: "PDF herunterladen",
      preview: "Vorschau",
      generating: "Wird erstellt…",
    },
    validation: {
      title: "Ein paar Angaben fehlen noch",
      providerName: "Gib deinen vollständigen Namen ein",
      clientName: "Gib den Namen des Auftraggebers ein",
      items: "Füge mindestens eine Zeile mit gültigem Betrag hinzu",
      amount: "Gib einen gültigen Betrag ein, z. B. 1250,00",
      percent: "Gib einen Prozentsatz zwischen 0 und 100 ein",
      description: "Beschreibe die erbrachte Leistung",
    },
    toasts: {
      ready: "Dein PDF ist fertig",
      error: "Das PDF konnte nicht erstellt werden. Bitte versuch es noch einmal.",
      popupBlocked: "Dein Browser hat die Vorschau blockiert. Erlaube Pop-ups oder lade das PDF direkt herunter.",
    },
    mobileBar: { net: "Du erhältst", cta: "PDF laden" },
  },
  pdfLanguages: {
    it: "Italienisch",
    en: "Englisch",
    es: "Spanisch",
    fr: "Französisch",
    de: "Deutsch",
    "it+en": "Italienisch + Englisch",
    "it+es": "Italienisch + Spanisch",
    "it+fr": "Italienisch + Französisch",
    "it+de": "Italienisch + Deutsch",
  },
  support: {
    title: "Hat dir ItalyReceipt Zeit gespart?",
    text: "Es ist kostenlos und werbefinanziert. Wenn es dir geholfen hat, kannst du mir einen Kaffee spendieren.",
    button: "Kaffee spendieren",
  },
  howItWorks: {
    title: "So funktioniert's",
    subtitle: "Vom leeren Blatt zur unterschriebenen Quittung in drei Schritten.",
    steps: [
      {
        title: "Angaben ausfüllen",
        text: "Du, dein Auftraggeber und die Leistung. Alles wird nur in deinem Browser gespeichert.",
      },
      {
        title: "Zahlen prüfen",
        text: "Quellensteuer, INPS über 5.000 € und Stempelsteuer werden live nach den Regeln für 2026 berechnet.",
      },
      {
        title: "PDF herunterladen",
        text: "Bereit zum Unterschreiben und Versenden, auf Italienisch oder zweisprachig, mit allen Pflichtangaben.",
      },
    ],
  },
  personas: {
    title: "Gemacht für",
    subtitle: "Alle, die in Italien ohne USt-IdNr. für gelegentliche Arbeit bezahlt werden.",
    items: [
      {
        title: "Freelancer und Kreative",
        text: "Designer, Übersetzer, Fotografen und Entwickler, die einen gelegentlichen Auftrag annehmen.",
      },
      {
        title: "Studierende und Nebenjobs",
        text: "Nachhilfe, Events, Messejobs, kleine Aufträge: Werde vom ersten Job an korrekt bezahlt.",
      },
      {
        title: "Expats und Nichtansässige",
        text: "Zweisprachige PDFs und klare Regeln für Ausländer und Auftraggeber im Ausland.",
      },
      {
        title: "Unternehmen und Vereine",
        text: "Du beauftragst eine Gelegenheitskraft? Schick sie hierher – für eine Quittung mit der richtigen Quellensteuer.",
      },
    ],
  },
  guidesSection: {
    title: "Ratgeber",
    subtitle: "Verständliche Antworten auf die Fragen, die sich alle stellen.",
    readGuide: "Ratgeber lesen",
    allGuides: "Alle Ratgeber",
  },
  faq: {
    title: "Häufige Fragen",
    items: [
      {
        q: "Was ist eine Quittung für Prestazione occasionale in Italien?",
        a: "Das ist der steuerliche Abrechnungsbeleg für eine gelegentliche selbstständige Tätigkeit in Italien ohne eigene USt-IdNr. (Partita IVA) nach Art. 2222 Codice civile und Art. 67 Abs. 1 Buchst. l TUIR. Wer diese Regelung nutzen darf, erfährst du im Ratgeber [In Italien arbeiten ohne Partita IVA](/de/in-italien-arbeiten-ohne-partita-iva/).",
      },
      {
        q: "Wie fülle ich die Quittung aus und welche Pflichtangaben gehören darauf?",
        a: "Erforderlich sind eine fortlaufende Nummer und das Datum, deine Daten samt italienischem Codice fiscale, die Kundendaten (Partita IVA oder Steuernummer), eine genaue Leistungsbeschreibung, Brutto- und Nettobetrag, der Mehrwertsteuer-Hinweis (Art. 5 DPR 633/1972), die 5.000-€-INPS-Erklärung, Zahlungsdaten und deine Unterschrift. Alle Schritte zeigt [Rechnung in Italien ohne USt-IdNr. schreiben](/de/rechnung-in-italien-ohne-ust-id/).",
      },
      {
        q: "Worin liegt der Unterschied zwischen einer Quittung (Ricevuta) und einer Rechnung (Fattura)?",
        a: "Eine Fattura (in Italien meist als elektronische XML-Rechnung über das SDI-System) dürfen nur Inhaber einer Partita IVA ausstellen. Gelegentliche Arbeit unterliegt keiner Mehrwertsteuer – der gesetzlich vorgesehene Beleg ist daher eine unterschriebene Quittung als PDF oder auf Papier, wie in unserer [Quittungs-Vorlage für Italien](/de/quittung-vorlage-italien/) dargestellt.",
      },
      {
        q: "Darf ich in Italien ohne Partita IVA eine Quittung ausstellen?",
        a: "Ja, sofern der Auftrag tatsächlich gelegentlich ist – also einmalig oder sporadisch, weder regelmäßig noch dauerhaft oder unternehmerisch organisiert. Bei laufender oder planmäßig wiederholter Tätigkeit ist in Italien unabhängig von der Umsatzhöhe eine Partita IVA erforderlich.",
      },
      {
        q: "Wie funktioniert die 20-%-Quellensteuer (Ritenuta d'acconto) und wann fällt sie an?",
        a: "Ist dein Auftraggeber ein italienisches Unternehmen, ein Verein oder ein Freiberufler im Regelbesteuerungsverfahren, behält er 20 % des Bruttohonorars als Vorauszahlung auf deine italienische Einkommensteuer (IRPEF) ein und führt sie per Formular F24 ab. Bei Privatpersonen, Kunden im Regime forfettario und ausländischen Kunden ohne Niederlassung in Italien erfolgt kein Abzug (0 %). Steuerlich Nichtansässigen ziehen italienische Firmen für Arbeit in Italien 30 % Abgeltungsteuer ab, sofern kein Doppelbesteuerungsabkommen greift.",
      },
      {
        q: "Wie berechne ich den Auszahlungsbetrag netto (oder das Brutto aus dem Netto)?",
        a: "Unterhalb von 5.000 € Jahressumme bei einem italienischen Geschäftskunden ziehst du 20 % Quellensteuer vom Brutto ab: Aus 1.000 € brutto werden 800 € netto. Hast du ein Nettohonorar vereinbart, teile durch 0,80 (800 € / 0,80 = 1.000 € brutto) oder nutze den Rückwärtsrechner direkt im Generator.",
      },
      {
        q: "Was passiert beim Überschreiten der jährlichen 5.000-€-Schwelle beim INPS?",
        a: "5.000 € sind weder eine Verdienstgrenze noch ein Einkommensteuer-Freibetrag (IRPEF fällt ab dem ersten Euro an), sondern die Jahresschwelle der INPS Gestione Separata über alle Kunden hinweg nach Zuflussprinzip. Nur auf den Teil über 5.000 € werden Sozialversicherungsbeiträge fällig (2026: 33,72 % bzw. 24 % bei anderweitiger Pflichtversicherung), aufgeteilt in 2/3 für den Kunden und 1/3 Abzug auf deiner Quittung – Details im Ratgeber zur [5.000-Euro-Grenze in Italien](/de/5000-euro-grenze-italien/).",
      },
      {
        q: "Wann benötige ich die 2-€-Stempelmarke (Marca da bollo)?",
        a: "Sobald das Bruttohonorar einer Quittung 77,47 € übersteigt. Kaufe spätestens am Quittungsdatum eine italienische Marca da bollo über 2 €, klebe sie auf das Original, trage die 14-stellige Kennnummer ein und berechne die 2 € optional quellensteuerfrei an den Kunden weiter.",
      },
      {
        q: "Brauche ich einen Quittungsblock aus Papier oder genügt ein digitales PDF?",
        a: "Ein vorgedruckter Papierblock ist nicht nötig: Ein fortlaufend nummeriertes PDF mit allen italienischen Pflichtangaben ersetzt ihn vollständig. Ein unterschriebenes Papieroriginal wird nur benötigt, wenn ab 77,47 € die physische 2-€-Stempelmarke aufgeklebt werden muss.",
      },
      {
        q: "Können auch Ausländer und Nichtansässige ItalyReceipt nutzen?",
        a: "Ja, mit einem italienischen Codice fiscale (sowie einem zur Erwerbstätigkeit berechtigenden Aufenthaltstitel bei Nicht-EU-Bürgern in Italien). Der Generator unterstützt die 30-%-Regel für Nichtansässige, DBA-Befreiungen, Auslandskunden und zweisprachige PDFs – siehe [Prestazione occasionale für Ausländer](/de/prestazione-occasionale-auslaender/).",
      },
      {
        q: "Ist der PDF-Download wirklich kostenlos und bleiben meine Daten privat?",
        a: "Ja, Erstellung und Download des PDFs sind zu 100 % kostenlos und ohne Registrierung. Alles läuft lokal in deinem Browser: Deine Eingaben werden ausschließlich im lokalen Speicher deines Geräts gesichert und nie an Server gesendet – mehr dazu in unserer [Datenschutzerklärung](/de/datenschutz/).",
      },
      {
        q: "Ersetzt ItalyReceipt eine Steuerberatung und muss ich die Quittung unterschreiben?",
        a: "ItalyReceipt erstellt eine Quittungsvorlage auf Basis der allgemeinen italienischen Vorschriften und ersetzt keine individuelle Beratung durch einen Commercialista oder ein CAF. Unterschreibe jede Quittung (handschriftlich oder digital), sende sie dem Kunden und bewahre Kopien samt Zahlungsnachweis mindestens fünf Jahre auf.",
      },
    ],
  },
  guidePage: {
    updated: "Aktualisiert",
    minRead: "{min} Min. Lesezeit",
    related: "Weiterlesen",
    onThisPage: "Auf dieser Seite",
    endCtaTitle: "Bereit für deine Quittung?",
    endCtaText: "Quellensteuer, INPS und Stempelsteuer werden für dich berechnet. Kostenlos, privat, zweisprachiges PDF.",
    endCtaButton: "Zum Generator",
    inlineCtaTitle: "Spar dir die Rechnerei",
    inlineCtaText: "Unser kostenloser Generator wendet diese Regeln für dich an und erstellt ein unterschriftsreifes PDF.",
    inlineCtaButton: "Meine Quittung erstellen",
    callouts: { info: "Gut zu wissen", tip: "Tipp", warning: "Achtung", example: "Beispiel" },
  },
  guidesIndex: {
    title: "Ratgeber: In Italien arbeiten ohne Partita IVA",
    subtitle: "Alles zur Prestazione occasionale – einfach erklärt und immer aktuell.",
  },
  consent: {
    title: "Cookies nur mit deiner Zustimmung",
    text: "Wir würden gern Cookies für Statistik (Google Analytics) und Werbung (Google AdSense) verwenden, die ItalyReceipt kostenlos halten. Der Generator funktioniert auch ohne sie, und du kannst deine Auswahl jederzeit unter „Cookie-Einstellungen“ ändern.",
    accept: "Alle akzeptieren",
    reject: "Alle ablehnen",
    customize: "Anpassen",
    save: "Auswahl speichern",
    settingsTitle: "Cookie-Einstellungen",
    alwaysOn: "Immer aktiv",
    categories: {
      necessary: {
        title: "Unbedingt erforderlich",
        text: "Merken sich deine Cookie-Auswahl und deine Eingaben im Generator, gespeichert nur in deinem Browser.",
      },
      analytics: {
        title: "Statistik",
        text: "Google Analytics zeigt uns, welche Seiten hilfreich sind. Deine Eingaben im Generator werden dabei nie übertragen.",
      },
      ads: {
        title: "Werbung",
        text: "Google AdSense zeigt Werbung, die die Seite kostenlos hält. Mit deiner Einwilligung kann sie personalisiert sein.",
      },
    },
    privacyLink: "Zur Datenschutzerklärung",
  },
  footer: {
    tagline: "Kostenlose Quittungen für Gelegenheitsarbeit in Italien.",
    disclaimer:
      "ItalyReceipt bietet allgemeine Informationen und einen Dokumentengenerator. Das ist keine Steuer- oder Rechtsberatung: Lass deine Situation von einem Commercialista oder CAF prüfen.",
    product: "Produkt",
    resources: "Ratgeber",
    legal: "Rechtliches",
    rulesReviewed: "Steuerregeln geprüft am {date}",
    rights: "© {year} ItalyReceipt",
  },
  notFound: {
    title: "Seite nicht gefunden",
    text: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    back: "Zurück zum Generator",
  },
};

export default de;
