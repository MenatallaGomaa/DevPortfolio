// German translations – only text lives here.
// Links, images, logos and tech tags are shared with portfolio.js and merged in i18n.js.
// Entries are matched by a stable key (company, institution, project title, cert file).

export const profile = {
  tagline: 'Ich entwickle performante, barrierefreie Web-Erlebnisse.',
  location: 'Deutschland',
}

export const about = {
  headline: 'Über mich',
  lead: 'Ich bin Mena – eine frontend-orientierte Entwicklerin, die komplexe, reale Probleme in klare, nutzerfreundliche Web-Erlebnisse verwandelt.',
  paragraphs: [
    'Das Web steht nie still: Probleme verändern sich, Tools werden besser, und es gibt immer Raum, etwas zu bauen, das wirklich hilft. Mich motiviert es, echte Probleme zu lösen und zu sehen, wie meine Arbeit über den Bildschirm hinaus Wirkung zeigt.',
    'Ich bin aus dem Vertrieb in die Tech-Branche gewechselt, und dieser Hintergrund prägt bis heute meine Arbeitsweise – ausgeprägtes Produktverständnis, klare Kommunikation und ein nutzerzentrierter Blick auf alles, was ich entwickle. Am wohlsten fühle ich mich in Teams, in denen Ideen hinterfragt, verfeinert und in durchdachte, skalierbare Lösungen umgesetzt werden.',
    'Ich spreche fließend Deutsch und Englisch und arbeite gern in diversen, internationalen Teams. Neugier, Anpassungsfähigkeit und kontinuierliches Lernen stehen im Mittelpunkt meiner Entwicklung als Engineer.',
    'Aktuell konzentriere ich mich auf moderne Webanwendungen mit sauberer Architektur, starker UX und wartbarem Code – und bin immer gespannt, was als Nächstes kommt.',
  ],
  skillsFocusTitle: 'Kompetenzen & Schwerpunkte',
  skillsFocus: [
    'Frontend- & Full-Stack-Webentwicklung',
    'Testing, Debugging & Codequalität',
    'Deployment, Tooling & Versionskontrolle (Git)',
    'Problemlösung & analytisches Denken',
    'Zusammenarbeit, Kommunikation & Teamarbeit',
    'UX-Bewusstsein & kreatives Denken',
    'Eigenverantwortung, Eigeninitiative & kontinuierliches Lernen',
    'Barrierefreiheit & inklusives Design',
  ],
}

export const experience = {
  Mercanis: {
    period: 'Feb. 2026 – heute',
    description: [
      "Entwicklung zentraler Produktfeatures mit SvelteKit, TypeScript und Tailwind – vom Ticket bis in die Produktion.",
      "Erweiterung und Refactoring einer modularen Frontend-Architektur, damit neue Features sauber integriert werden, während das Produkt wächst.",
      "Steigerung der Codequalität durch Code Reviews, Pair Programming sowie Tests mit Jest und Playwright.",
      "Umsetzung von Verbesserungen bei Performance, Barrierefreiheit und Developer Experience im gesamten Produkt."
    ],
  },
  BudnBed: {
    period: 'Nov. 2025 – Jan. 2026',
    description: [
      "Entwicklung zentraler Produktfeatures vom ersten Konzept bis in die Produktion für eine Plattform für Unterkünfte und Treffen von Studierenden für Studierende.",
      "Gestaltung vertrauensbasierter UX-Flows, die Buchungen und Treffen mit anderen Studierenden sicher und einfach machen.",
      "Enge Zusammenarbeit mit Product und Design, um die Vision des Startups in klare, intuitive Oberflächen umzusetzen.",
      "Aufbau skalierbarer React-Grundlagen, damit das Frontend mit dem Produkt wachsen kann und dabei schnell und barrierefrei bleibt."
    ],
    tags: ['React', 'JavaScript', 'APIs', 'UX Design', 'Startup', 'Produktentwicklung', 'Design-Zusammenarbeit', 'Skalierbares Frontend'],
  },
  'LEAP Digital Marketing GmbH': {
    period: 'Apr. 2025 – Jul. 2025',
    description: [
      "Konzeption und Launch von A/B- und multivariaten Tests in Kameleoon auf großen E-Commerce-Websites; Ableitung konkreter UX-Verbesserungen aus den Ergebnissen.",
      "Entwicklung von Frontend-Features mit JavaScript, HTML und CSS für reichweitenstarke Onlineshops.",
      "Implementierung von Tracking- und Personalisierungslogik, die User Journeys und Engagement verbesserte.",
      "Zusammenarbeit mit UX-Designer:innen, Analyst:innen und CRO-Manager:innen in einem agilen Team, um Tests mit messbarem Business-Impact zu priorisieren.",
      "Verbesserung von Performance und Barrierefreiheit sowie Behebung clientseitiger Fehler für stabile Experimente in der Produktion."
    ],
  },
  'ReDI School of Digital Integration': {
    role: 'Dozentin für Full-Stack-Entwicklung',
    period: 'Sep. 2024 – Dez. 2024',
    description: [
      "Unterricht in Full-Stack-Webentwicklung (HTML, CSS, JavaScript, React) für Frauen mit Fluchterfahrung als Vorbereitung auf den Einstieg in die Tech-Branche.",
      "Mentoring der Teilnehmerinnen bei ihrem eigenen Quereinstieg – auf Basis meines Wechsels vom Vertrieb in die Entwicklung.",
      "Gestaltung einer unterstützenden, inklusiven Lernumgebung gemeinsam mit einem Team aus Ehrenamtlichen."
    ],
    tags: ['Lehre', 'React', 'JavaScript', 'HTML', 'CSS', 'Mentoring', 'Full-Stack', 'Curriculum-Entwicklung'],
  },
  'COLNEO GmbH': {
    role: 'Softwareentwicklerin',
    period: 'Aug. 2024 – Okt. 2024',
    description: [
      "Umsetzung von Figma-Designs in responsive, pixelgenaue Benutzeroberflächen.",
      "Integration von REST-APIs für einen stabilen, effizienten Datenfluss zwischen Frontend und Backend.",
      "Anwendung moderner JavaScript-Best-Practices für eine sauberere, besser wartbare Codebasis."
    ],
  },
  Freelance: {
    role: 'Full-Stack-Entwicklerin',
    company: 'Freiberuflich',
    period: 'Jan. 2024 – Jul. 2024',
    description: "Umsetzung von Full-Stack-Webprojekten mit React, Node.js und REST-APIs – von den Anforderungen bis zum Deployment.",
  },
  SoftwareOne: {
    role: 'Sales Support Associate',
    period: 'Apr. 2023 – Sep. 2023',
    description: [
      "Unterstützung des B2B-Vertriebs durch Auftragsabwicklung, Angebotserstellung und Dokumentation für das Vertriebsteam.",
      "Steuerung von Workflows und Tickets in Microsoft Dynamics NAV (ERP) und ServiceNow.",
      "Zentrale Ansprechpartnerin für Kund:innen und Pflege der Vertriebsdaten als Entscheidungsgrundlage."
    ],
    tags: ['Vertriebskoordination', 'ServiceNow', 'Microsoft Azure', 'CRM', 'B2B', 'Pre-Sales-Support', 'Cloud Computing', 'SLA'],
  },
  'Pathus Beteiligungsgesellschaft GmbH': {
    role: 'Verkäuferin',
    period: 'Aug. 2019 – Mär. 2023',
    description: [
      "Kontinuierliches Erreichen und Übertreffen der Verkaufsziele durch beratungsorientierten Verkauf und Upselling.",
      "Positives Einkaufserlebnis durch kompetente Kundenberatung und schnelle Lösung von Anliegen.",
      "Unterstützung des Filialbetriebs durch Visual Merchandising und Warenwirtschaft."
    ],
    tags: ['Kundenservice', 'Verkauf & Verhandlung', 'Teamführung', 'Problemlösung', 'Bestandskontrolle', 'Visual Merchandising'],
  },
}

export const education = {
  Ironhack: {
    program: 'Remote-Bootcamp, Full Stack Web Development',
    period: 'Okt. 2023 – Dez. 2023',
    description: [
      'Vertiefung der Frontend-Kenntnisse (HTML, CSS, JavaScript ES6) und React für dynamische, responsive UIs. Im Backend: Express.js, Node.js und MongoDB; Datenkommunikation mit Axios.',
      'Versionskontrolle mit Git und GitHub. Kenntnisse in TypeScript, JSON, JWT, OOP und dem MERN-Stack. Responsives Design, Arbeit mit APIs, Tests mit Postman. Einsatz von Bootstrap und Mongoose ODM.',
      'Ausgeprägte Problemlösungskompetenz und effektive Teamarbeit mit klarer Kommunikation.',
    ],
  },
  'Susanna-Eger-Schule Leipzig': {
    program: 'Rechnungswesen und Betriebswirtschaft',
    period: 'Sep. 2019 – Jun. 2022',
    description: 'Kenntnisse in strategischem Management, Unternehmensführung und Organisationsentwicklung. Kompetenzen in der Steuerung von Unternehmensfinanzen und datenbasierter Entscheidungsfindung.',
    tags: ['Microsoft Office', 'Betriebswirtschaft', 'Strategisches Management'],
  },
}

export const projects = {
  'Bella Biladi Delivery Platform': {
    title: 'Bella Biladi Lieferplattform',
    description: 'Full-Stack-Lieferplattform für das Restaurant Bella Biladi in Leipzig. Echtzeit-GPS-Tracking der Fahrer:innen per WebSocket, interaktive Speisekarte mit Warenkorb, Admin-Dashboard für Bestellverwaltung und PDF-Bons, Fahrerportal mit Standortfreigabe und Routenoptimierung sowie sicherer Checkout mit Adressvalidierung und dynamischen Liefergebühren.',
  },
  'Bella Biladi Pizzeria': {
    description: 'Vollständig responsive Website für die Bella Biladi Pizzeria mit UI/UX aus Figma, Node.js/Express-Backend für Reservierungsanfragen, Google-Maps-API-Integration und Mobile-Optimierung.',
  },
  DriveEase: {
    description: 'Webanwendung zur Autovermietung mit intuitiver Oberfläche und reibungslosem Buchungsprozess. JWT-Authentifizierung für sichere Benutzerkonten.',
  },
  'Homyz Real Estate': {
    title: 'Homyz Immobilien',
    description: 'Immobilien-Website mit intuitiver Suche zum Filtern nach Lage, Preis und Ausstattung. Detaillierte Exposés mit umfassenden Informationen und Bildern.',
  },
  EvoGym: {
    description: 'Fitness-Webanwendung mit komponentenbasierter Architektur. TypeScript für statische Typisierung und Zuverlässigkeit, responsive UI mit Tailwind CSS.',
  },
}

export const certifications = {
  'volunteer-appreciation.pdf': 'ReDI Urkunde für ehrenamtliches Engagement',
  'ab-testing-certification.pdf': 'A/B-Testing-Kurs und Zertifizierung',
}

// Group names, plus only the skills whose German name differs.
export const skillGroups = {
  Frontend: 'Frontend',
  Backend: 'Backend',
  'Testing & Tools': 'Testing & Tools',
  Practices: 'Arbeitsweisen',
}

export const skills = {
  Accessibility: 'Barrierefreiheit',
  'Code Review': 'Code Reviews',
  'JWT Auth': 'JWT-Authentifizierung',
}
