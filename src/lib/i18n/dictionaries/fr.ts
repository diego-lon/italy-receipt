import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    homeTitle: "Reçu prestazione occasionale : générateur gratuit | ItalyReceipt",
    homeDescription:
      "Créez en quelques minutes un reçu de prestazione occasionale pour l'Italie : retenue de 20 %, INPS au-delà de 5 000 €, timbre de 2 €, PDF bilingue. Gratuit et privé.",
    guidesTitle: "Guides pour travailler en Italie sans Partita IVA",
    guidesDescription:
      "Des guides clairs et à jour sur la prestazione occasionale : reçus, retenue à la source, seuil INPS de 5 000 €, droit de timbre et règles pour les étrangers.",
    notFoundTitle: "Page introuvable",
    ogAlt: "ItalyReceipt — vos reçus de travail occasionnel en Italie, dans les règles",
  },
  common: {
    skipToContent: "Aller au contenu",
    language: "Langue",
    openMenu: "Ouvrir le menu",
    close: "Fermer",
    home: "Accueil",
    menu: "Menu",
    mainNav: "Navigation principale",
    breadcrumb: "Fil d'Ariane",
  },
  nav: {
    generator: "Générateur",
    guides: "Guides",
    faq: "FAQ",
    privacy: "Confidentialité et cookies",
    cookieSettings: "Paramètres des cookies",
    support: "Offrez-moi un café",
    cta: "Créer un reçu",
  },
  hero: {
    badge: "À jour des règles 2026",
    title: "Vos reçus de travail occasionnel en Italie, *dans les règles*",
    subtitle:
      "Créez en quelques minutes une *ricevuta per prestazione occasionale* prête à signer. Retenue à la source, INPS et droit de timbre sont calculés pour vous : c'est gratuit, sans inscription, et vos données ne quittent jamais votre navigateur.",
    cta: "Créer mon reçu",
    secondaryCta: "Lire les guides",
    trust: ["100 % gratuit", "Sans inscription", "Données sur votre appareil", "PDF bilingue"],
  },
  generator: {
    title: "Générateur de reçu",
    subtitle: "Remplissez les champs : les montants se calculent au fil de la saisie.",
    privacyNote:
      "Tout reste dans ce navigateur. Vos informations sont enregistrées localement pour vous éviter de les ressaisir.",
    clearData: "Effacer les données",
    clearConfirmTitle: "Supprimer les données enregistrées ?",
    clearConfirmText:
      "Cette action supprime toutes les informations enregistrées dans ce navigateur (vous, votre client, les montants et les coordonnées de paiement).",
    clearConfirmButton: "Tout supprimer",
    cancel: "Annuler",
    cleared: "Données supprimées",
    newReceipt: "Nouveau reçu",
    newReceiptDone: "Prêt pour un nouveau reçu : vos informations ont été conservées et le numéro est passé au suivant.",
    optional: "facultatif",
    sections: {
      provider: { title: "Vous", description: "La personne qui a réalisé le travail et émet le reçu." },
      client: { title: "Votre client", description: "Qui vous paie." },
      work: { title: "Travail et montants", description: "Décrivez le travail et indiquez le montant brut de chaque ligne." },
      taxes: {
        title: "Impôts et cotisations",
        description: "Appliqués automatiquement selon le type de client. Ne modifiez que ce qui vous concerne.",
      },
      payment: { title: "Paiement et notes", description: "Comment le client doit vous payer." },
    },
    fields: {
      fullName: "Nom et prénom",
      fullNamePlaceholder: "Mario Rossi",
      taxCode: "Codice fiscale",
      taxCodePlaceholder: "RSSMRA80A01H501U",
      taxCodeHelp:
        "Votre code fiscal italien à 16 caractères. Les étrangers peuvent le demander à l'Agenzia delle Entrate.",
      address: "Adresse",
      addressPlaceholder: "Via Roma 1\n20121 Milano (MI)",
      nonResident: "Je n'ai pas ma résidence fiscale en Italie",
      nonResidentHelp:
        "Les entreprises italiennes appliquent aux non-résidents une retenue libératoire de 30 %, sauf convention fiscale.",
      clientType: "Type de client",
      clientTypes: {
        "it-business": {
          label: "Entreprise italienne",
          description: "Société, association ou professionnel avec numéro de TVA. Applique la retenue.",
        },
        "it-private": {
          label: "Particulier",
          description: "Une personne, ou une entreprise au régime forfaitaire (forfettario) sans retenue.",
        },
        foreign: {
          label: "Client étranger",
          description: "Établi hors d'Italie, sans présence fiscale en Italie.",
        },
      },
      clientName: "Nom ou raison sociale",
      clientNamePlaceholder: "Rossi Design S.r.l.",
      clientTaxCode: "Codice fiscale ou n° de TVA",
      clientTaxCodeForeign: "Identifiant fiscal ou n° de TVA",
      clientTaxCodePlaceholder: "IT01234567890",
      clientAddress: "Adresse",
      clientAddressPlaceholder: "Corso Italia 10\n00198 Roma (RM)",
      receiptNumber: "N° de reçu",
      receiptNumberPlaceholder: "1/2026",
      date: "Date",
      place: "Lieu",
      placePlaceholder: "Milano",
      itemDescription: "Description",
      itemDescriptionPlaceholder: "Création d'un logo pour la campagne de printemps",
      itemAmount: "Montant brut",
      addItem: "Ajouter une ligne",
      removeItem: "Supprimer la ligne",
      priorYearGross: "Déjà perçu cette année pour du travail occasionnel",
      priorYearGrossHelp:
        "Total brut de tous vos clients depuis le 1er janvier, hors ce reçu. Nécessaire pour le seuil INPS de 5 000 €.",
      inpsReduced: "Je suis à la retraite ou j'ai déjà une autre couverture retraite obligatoire",
      inpsReducedHelp: "Taux INPS de 24 % au lieu de 33,72 % (par exemple si vous avez aussi un emploi salarié).",
      stampCharged: "Refacturer le timbre de 2 € au client",
      stampChargedHelp: "Le montant s'ajoute au total et n'est pas soumis à la retenue.",
      stampId: "N° de série du timbre",
      stampIdPlaceholder: "14 chiffres imprimés sur la marca da bollo",
      customRate: "Taux de retenue personnalisé (%)",
      customRatePlaceholder: "Automatique",
      customRateHelp:
        "Uniquement si un autre taux s'applique à vous (par exemple 0 % grâce à une convention fiscale pour les non-résidents). Laissez vide pour le taux automatique.",
      paymentMethod: "Mode de paiement",
      paymentMethods: { bank: "Virement bancaire", cash: "Espèces", paypal: "PayPal", other: "Autre" },
      paymentDetails: "Coordonnées de paiement",
      paymentDetailsPlaceholders: {
        bank: "IBAN IT60 X054 2811 1010 0000 0123 456",
        cash: "",
        paypal: "nom@exemple.com",
        other: "par ex. Satispay, chèque…",
      },
      notes: "Notes",
      notesPlaceholder: "Toute autre information à faire figurer sur le reçu",
      pdfLanguage: "Langue du PDF",
    },
    advanced: "Options avancées",
    summary: {
      title: "Récapitulatif",
      gross: "Montant brut",
      withholding: "Retenue à la source {rate}",
      withholdingFinal: "Retenue libératoire {rate}",
      noWithholding: "Retenue à la source",
      none: "aucune",
      inpsWorker: "INPS, votre part (1/3)",
      stamp: "Timbre refacturé au client",
      net: "Vous recevez",
      clientCost: "Coût total pour le client",
      clientInps: "dont {amount} d'INPS à la charge du client",
      reasons: {
        "business-resident":
          "Votre client retient 20 % (ritenuta d'acconto) et les reverse à l'État pour votre compte.",
        "business-non-resident":
          "En tant que non-résident, vous subissez une retenue libératoire de 30 %, sauf convention fiscale applicable.",
        "private-client":
          "Les particuliers ne pratiquent pas de retenue : vous recevez la totalité du montant et l'indiquez dans votre déclaration de revenus.",
        "foreign-client":
          "Les clients étrangers n'appliquent pas de retenue italienne : si vous êtes résident fiscal en Italie, déclarez ce revenu dans votre déclaration de revenus.",
        "custom-rate": "Taux de retenue personnalisé défini dans les options avancées.",
      },
      inpsBelow: "Encore {amount} avant le seuil INPS de 5 000 € cette année.",
      inpsAbove:
        "Au-delà de 5 000 € cette année : INPS {rate} sur {base}. Inscrivez-vous à la Gestione Separata de l'INPS et prévenez votre client.",
      inpsAboveOtherClient:
        "Au-delà de 5 000 € cette année : des cotisations INPS peuvent être dues. Renseignez-vous auprès d'un CAF ou d'un commercialista.",
      stampRequired: "Timbre de 2 € obligatoire : apposez une marca da bollo sur l'original.",
      stampNotRequired: "Pas de droit de timbre (jusqu'à 77,47 €).",
    },
    reverse: {
      trigger: "Partir du montant net",
      title: "Calculer le brut à partir du net",
      description: "Saisissez le montant que vous voulez recevoir : nous calculons le brut à indiquer sur le reçu.",
      target: "Montant net souhaité",
      result: "Brut à facturer",
      inexact: "Valeur la plus proche : {net} net.",
      apply: "Utiliser ce montant",
      applied: "Montant brut mis à jour",
    },
    actions: {
      download: "Télécharger le PDF",
      preview: "Aperçu",
      generating: "Génération…",
    },
    validation: {
      title: "Il manque quelques informations",
      providerName: "Indiquez vos nom et prénom",
      clientName: "Indiquez le nom du client",
      items: "Ajoutez au moins une ligne avec un montant valide",
      amount: "Saisissez un montant valide, par ex. 1250,00",
      percent: "Saisissez un pourcentage entre 0 et 100",
      description: "Décrivez le travail effectué",
    },
    toasts: {
      ready: "Votre PDF est prêt",
      error: "Impossible de générer le PDF. Veuillez réessayer.",
      popupBlocked: "Votre navigateur a bloqué l'aperçu. Autorisez les pop-ups ou utilisez « Télécharger le PDF ».",
    },
    mobileBar: { net: "Vous recevez", cta: "Télécharger" },
  },
  pdfLanguages: {
    it: "Italien",
    en: "Anglais",
    es: "Espagnol",
    fr: "Français",
    de: "Allemand",
    "it+en": "Italien + anglais",
    "it+es": "Italien + espagnol",
    "it+fr": "Italien + français",
    "it+de": "Italien + allemand",
  },
  support: {
    title: "ItalyReceipt vous a fait gagner du temps ?",
    text: "Le site est gratuit et financé par la publicité. S'il vous a été utile, vous pouvez m'offrir un café.",
    button: "Offrez-moi un café",
  },
  howItWorks: {
    title: "Comment ça marche",
    subtitle: "De la page blanche au reçu signé en trois étapes.",
    steps: [
      {
        title: "Remplissez les champs",
        text: "Vous, votre client et le travail. Tout est enregistré uniquement dans votre navigateur.",
      },
      {
        title: "Vérifiez les montants",
        text: "Retenue à la source, INPS au-delà de 5 000 € et droit de timbre sont calculés en direct selon les règles 2026.",
      },
      {
        title: "Téléchargez le PDF",
        text: "Prêt à signer et à envoyer, en italien ou bilingue, avec toutes les mentions obligatoires.",
      },
    ],
  },
  personas: {
    title: "Conçu pour",
    subtitle: "Toute personne payée pour un travail occasionnel en Italie sans Partita IVA.",
    items: [
      {
        title: "Freelances et créatifs",
        text: "Graphistes, traducteurs, photographes et développeurs qui acceptent une mission ponctuelle.",
      },
      {
        title: "Étudiants et petits boulots",
        text: "Cours particuliers, événementiel, accueil, petits travaux : soyez payé dans les règles dès votre première mission.",
      },
      {
        title: "Expatriés et non-résidents",
        text: "Des PDF bilingues et des règles claires pour les travailleurs et les clients étrangers.",
      },
      {
        title: "Entreprises et associations",
        text: "Vous faites appel à un travailleur occasionnel ? Envoyez-le ici pour un reçu avec la bonne retenue.",
      },
    ],
  },
  guidesSection: {
    title: "Guides",
    subtitle: "Des réponses claires aux questions que tout le monde se pose.",
    readGuide: "Lire le guide",
    allGuides: "Tous les guides",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Qu'est-ce qu'un reçu de prestazione occasionale en Italie ?",
        a: "C'est le justificatif fiscal que vous émettez lorsque vous êtes rémunéré pour une mission ponctuelle de travail indépendant en Italie sans numéro de TVA (Partita IVA), régi par l'art. 2222 du Code civil italien et l'art. 67, al. 1, let. l du TUIR. Consultez notre [guide pour travailler en Italie sans Partita IVA](/fr/travailler-en-italie-sans-partita-iva/) pour connaître les conditions.",
      },
      {
        q: "Comment remplir le reçu et quelles mentions obligatoires doit-il comporter ?",
        a: "Il doit mentionner un numéro progressif et la date, vos coordonnées et votre codice fiscale italien, celles du client (Partita IVA ou code fiscal), la description précise de la mission, le brut et le net, la mention hors champ TVA (art. 5 DPR 633/1972), la déclaration relative au seuil INPS de 5 000 €, le mode de paiement et votre signature. Suivez notre guide sur [comment facturer en Italie sans numéro de TVA](/fr/comment-facturer-en-italie-sans-tva/).",
      },
      {
        q: "Quelle différence entre un reçu de travail occasionnel et une facture (fattura) ?",
        a: "En Italie, une fattura (facture électronique transmise via le système SDI) est réservée aux titulaires d'une Partita IVA. Le travail occasionnel étant hors champ de la TVA, un reçu signé en PDF ou sur papier constitue le seul document légal : découvrez notre [modèle de reçu pour l'Italie](/fr/modele-recu-italie/).",
      },
      {
        q: "Peut-on émettre un reçu en Italie sans posséder de Partita IVA ?",
        a: "Oui, à condition que l'activité reste véritablement occasionnelle : ponctuelle, ni habituelle, ni continue, ni organisée professionnellement. Dès lors que l'activité devient régulière ou suivie, l'ouverture d'une Partita IVA est obligatoire quel que soit le montant perçu.",
      },
      {
        q: "Comment fonctionne la retenue à la source de 20 % (ritenuta d'acconto) et quand s'applique-t-elle ?",
        a: "Lorsque le client est une société, une association ou un professionnel italien assujetti au régime ordinaire, il retient 20 % du montant brut à titre d'acompte sur votre impôt italien sur le revenu (IRPEF) et le reverse à l'État via le formulaire F24. Aucune retenue (0 %) ne s'applique avec un particulier, un client au regime forfettario ou une entreprise étrangère sans présence en Italie. Les non-résidents payés par une entreprise italienne pour un travail effectué en Italie subissent une retenue libératoire de 30 %, sauf convention fiscale.",
      },
      {
        q: "Comment calculer le montant net à percevoir (ou retrouver le brut à partir du net) ?",
        a: "En dessous de 5 000 € par an avec une entreprise italienne, retranchez 20 % de retenue du brut : pour 1 000 € brut, vous percevez 800 € net. Si vous avez négocié un montant net en poche, divisez par 0,80 (800 € / 0,80 = 1 000 € brut) ou utilisez le calculateur inversé intégré au générateur.",
      },
      {
        q: "Que se passe-t-il au-delà du seuil annuel de 5 000 € pour les cotisations INPS ?",
        a: "5 000 € n'est ni un plafond de gains ni une franchise d'impôt sur le revenu (l'IRPEF s'applique dès le premier euro), mais le seuil annuel de la Gestione Separata de l'INPS tous clients confondus (encaissements de l'année civile). Seule la fraction dépassant 5 000 € supporte des cotisations sociales (33,72 % en 2026, ou 24 % si vous avez déjà une couverture obligatoire), réparties à raison de 2/3 pour le client et 1/3 déduit sur votre reçu : lisez le [guide du plafond de 5 000 € en Italie](/fr/plafond-5000-euros-italie/).",
      },
      {
        q: "Quand faut-il apposer le timbre fiscal de 2 € (marca da bollo) ?",
        a: "Dès que le montant brut du reçu dépasse 77,47 €. Achetez une marca da bollo italienne de 2 € datée au plus tard du jour du reçu, collez-la sur l'original, reportez son numéro à 14 chiffres et, si convenu, refacturez ces 2 € au client (hors retenue).",
      },
      {
        q: "Existe-t-il une alternative numérique gratuite au carnet de reçus papier ?",
        a: "Oui : aucun carnet préimprimé n'est requis par la loi italienne. Un PDF numéroté chronologiquement comportant toutes les mentions légales est pleinement valable ; l'exemplaire papier original ne reste nécessaire que pour y coller physiquement le timbre fiscal de 2 € au-delà de 77,47 €.",
      },
      {
        q: "Les étrangers et non-résidents peuvent-ils utiliser ItalyReceipt ?",
        a: "Oui, dès lors que vous disposez d'un codice fiscale italien (et d'un titre de séjour autorisant le travail pour les ressortissants hors UE en Italie). Le générateur gère la retenue de 30 % des non-résidents, les conventions fiscales, les clients étrangers et les PDF bilingues : voir [prestazione occasionale pour les étrangers](/fr/prestazione-occasionale-etrangers/).",
      },
      {
        q: "Le téléchargement du PDF est-il vraiment gratuit et mes données sont-elles privées ?",
        a: "Oui, la création et le téléchargement du PDF sont 100 % gratuits et sans inscription. Tout fonctionne dans votre navigateur : vos informations restent stockées localement sur votre appareil et ne sont jamais transmises à un serveur, comme précisé dans notre [politique de confidentialité](/fr/confidentialite/).",
      },
      {
        q: "ItalyReceipt remplace-t-il un expert-comptable et dois-je signer le reçu ?",
        a: "ItalyReceipt génère un modèle de reçu fondé sur les règles générales italiennes et ne remplace pas l'avis d'un commercialista ou d'un CAF. Signez toujours le reçu (à la main ou électroniquement), transmettez-le au client et conservez une copie avec la preuve de paiement pendant au moins cinq ans.",
      },
    ],
  },
  guidePage: {
    updated: "Mis à jour le",
    minRead: "{min} min de lecture",
    related: "À lire aussi",
    onThisPage: "Sur cette page",
    endCtaTitle: "Prêt à créer votre reçu ?",
    endCtaText: "Retenue, INPS et droit de timbre calculés pour vous. Gratuit, privé, PDF bilingue.",
    endCtaButton: "Ouvrir le générateur",
    inlineCtaTitle: "Évitez les calculs",
    inlineCtaText: "Notre générateur gratuit applique ces règles pour vous et crée un PDF prêt à signer.",
    inlineCtaButton: "Créer mon reçu",
    callouts: { info: "Bon à savoir", tip: "Astuce", warning: "Attention", example: "Exemple" },
  },
  guidesIndex: {
    title: "Guides pour travailler en Italie sans Partita IVA",
    subtitle: "Tout sur la prestazione occasionale, expliqué simplement et tenu à jour.",
  },
  consent: {
    title: "Des cookies, seulement avec votre accord",
    text: "Nous aimerions utiliser des cookies de mesure d'audience (Google Analytics) et de publicité (Google AdSense), qui permettent à ItalyReceipt de rester gratuit. Le générateur fonctionne sans eux, et vous pouvez modifier votre choix à tout moment via « Paramètres des cookies ».",
    accept: "Tout accepter",
    reject: "Tout refuser",
    customize: "Personnaliser",
    save: "Enregistrer mes choix",
    settingsTitle: "Paramètres des cookies",
    alwaysOn: "Toujours actifs",
    categories: {
      necessary: {
        title: "Strictement nécessaires",
        text: "Mémorisent votre choix de consentement et les informations saisies dans le générateur, stockées uniquement dans votre navigateur.",
      },
      analytics: {
        title: "Mesure d'audience",
        text: "Google Analytics nous indique quelles pages sont utiles. Rien de ce que vous saisissez dans le générateur n'est jamais envoyé.",
      },
      ads: {
        title: "Publicité",
        text: "Google AdSense affiche des annonces qui permettent au site de rester gratuit. Avec votre consentement, les annonces peuvent être personnalisées.",
      },
    },
    privacyLink: "Lire la politique de confidentialité",
  },
  footer: {
    tagline: "Des reçus gratuits pour le travail occasionnel en Italie.",
    disclaimer:
      "ItalyReceipt fournit des informations générales et un générateur de documents. Ce n'est pas un conseil fiscal ou juridique : faites vérifier votre situation par un commercialista ou un CAF.",
    product: "Produit",
    resources: "Guides",
    legal: "Informations légales",
    rulesReviewed: "Règles fiscales vérifiées le {date}",
    rights: "© {year} ItalyReceipt",
  },
  notFound: {
    title: "Page introuvable",
    text: "La page que vous cherchez n'existe pas ou a été déplacée.",
    back: "Retour au générateur",
  },
};

export default fr;
