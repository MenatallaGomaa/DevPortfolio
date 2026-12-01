import * as en from './data/portfolio'
import * as de from './data/portfolio.de'

export const LANGUAGES = ['en', 'de']

export const ui = {
  en: {
    nav: {
      about: 'About me',
      experience: 'Experience',
      education: 'Education',
      projects: 'Projects',
      certifications: 'Certifications',
      skills: 'Skills',
      contact: 'Contact',
    },
    toggleMenu: 'Toggle menu',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    switchLanguage: 'Auf Deutsch wechseln',
    available: 'Currently Frontend Engineer at Mercanis',
    downloadCv: 'Download CV',
    emailMe: 'Email me',
    emailSubject: 'Portfolio contact',
    featuredProjects: 'Featured Projects',
    code: 'Code',
    live: 'Live',
    connect: 'Connect',
    scrollTop: 'Scroll to top',
    footer: 'Designed and built with care. Get in touch above.',
    metaDescription: 'Menatalla Gomaa – Frontend Engineer in Germany building fast, accessible web apps with SvelteKit, TypeScript and React.',
    codeFor: (title) => `Source code for ${title}`,
    liveFor: (title) => `Live demo of ${title}`,
  },
  de: {
    nav: {
      about: 'Über mich',
      experience: 'Erfahrung',
      education: 'Ausbildung',
      projects: 'Projekte',
      certifications: 'Zertifikate',
      skills: 'Skills',
      contact: 'Kontakt',
    },
    toggleMenu: 'Menü öffnen oder schließen',
    themeToLight: 'Zum hellen Modus wechseln',
    themeToDark: 'Zum dunklen Modus wechseln',
    switchLanguage: 'Switch to English',
    available: 'Aktuell Frontend Engineer bei Mercanis',
    downloadCv: 'Lebenslauf herunterladen',
    emailMe: 'E-Mail schreiben',
    emailSubject: 'Kontakt über Portfolio',
    featuredProjects: 'Ausgewählte Projekte',
    code: 'Code',
    live: 'Live',
    connect: 'Kontakt',
    scrollTop: 'Nach oben scrollen',
    footer: 'Mit Sorgfalt gestaltet und entwickelt. Kontaktiere mich gern oben.',
    metaDescription: 'Menatalla Gomaa – Frontend Engineer in Deutschland. Schnelle, barrierefreie Webanwendungen mit SvelteKit, TypeScript und React.',
    codeFor: (title) => `Quellcode von ${title}`,
    liveFor: (title) => `Live-Demo von ${title}`,
  },
}

// Merge German text onto the English data so links, images and tags stay in one place.
const merge = (list, overrides, key) =>
  list.map((item) => ({ ...item, ...(overrides[item[key]] || {}) }))

const german = {
  profile: { ...en.profile, ...de.profile },
  about: {
    ...en.about,
    ...de.about,
    skillsFocus: en.about.skillsFocus.map((item, i) => ({ ...item, label: de.about.skillsFocus[i] ?? item.label })),
  },
  experience: merge(en.experience, de.experience, 'company'),
  education: merge(en.education, de.education, 'institution'),
  projects: merge(en.projects, de.projects, 'title'),
  certifications: en.certifications.map((c) => ({ ...c, title: de.certifications[c.file] ?? c.title })),
  skills: en.skills.map(({ group, items }) => ({
    group: de.skillGroups[group] ?? group,
    items: items.map((s) => de.skills[s] ?? s),
  })),
}

export const content = { en, de: german }

export function getInitialLanguage() {
  const saved = localStorage.getItem('portfolio-lang')
  if (LANGUAGES.includes(saved)) return saved
  return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en'
}
