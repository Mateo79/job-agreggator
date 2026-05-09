export const NAV_LINKS = [
  { label: 'Accueil', section: 'hero', active: true },
  { label: 'Comment ça marche', section: 'comment-ca-marche' },
  { label: 'Offres', section: 'offres' },
  { label: 'Pourquoi nous', section: 'pourquoi-nous' },
];

export const STEPS = [
  { num: 1, title: 'Crée ton profil', desc: 'Inscris-toi et complète ton profil en quelques minutes' },
  { num: 2, title: 'Cherche une offre', desc: 'Parcourir les centaines d\'offres qui te correspondent' },
  { num: 3, title: 'Postule facilement', desc: 'Envoie ta candidature en un clic et suis son avancement' },
];

// Offres factices
export const JOBS = [
  { id: 1, company: 'Airbnb', logo: 'AIR', color: 'red', title: 'Développeur Fullstack', location: 'Paris, France', type: 'Full-time' },
  { id: 2, company: 'Amazon', logo: 'AMZ', color: 'orange', title: 'Data Scientist', location: 'Luxembourg, Luxembourg', type: 'CDI' },
  { id: 3, company: 'Spotify', logo: 'SPT', color: 'green', title: 'Product Manager', location: 'Paris, France', type: 'CDI' },
  { id: 4, company: 'Microsoft', logo: 'MSF', color: 'blue', title: 'Ingénieur Logiciel', location: 'Lille, France', type: 'CDI' },
  { id: 5, company: 'IBM', logo: 'IBM', color: 'blue', title: 'Business Analyst', location: 'Marseil, France', type: 'Freelance' },
  { id: 6, company: 'Google', logo: 'GGL', color: 'red', title: 'UX/UI Designer', location: 'Paris, France', type: 'CDI' },
];

export const FEATURES = [
  { icon: '💰', title: 'Salaires toujours affichés', desc: 'Fini les offres sans fourchette de salaire. Chez nous, la transparence salariale est obligatoire.' },
  { icon: '📋', title: 'Processus clairs', desc: 'Chaque entreprise décrit ses étapes de recrutement. Vous savez exactement à quoi vous attendre.' },
  { icon: '⏱️', title: 'Délais de réponse garantis', desc: 'Les entreprises s\'engagent sur un délai de réponse. Fini le ghosting après un entretien.' },
];

// numbers and stats
export const STATS = [
  { value: 500, label: 'Offres disponibles', icon: '🔍' },
  { value: 2000, label: 'Candidats inscrits', icon: '👥' },
  { value: 100, label: 'Entreprises partenaires', icon: '🏢' },
];

export const TRUSTED_COMPANIES = [
  'Google',
  'Microsoft',
  'Airbnb',
  'Amazon',
  'LinkedIn',
  'Spotify',
  'Uber',
  'Meta',
  'Netflix',
  'Stripe'
];
