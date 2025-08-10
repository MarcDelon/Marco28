export const content = {
  orgName: 'Égalité Pour Tous',
  tagline: 'Partenaire social & catalyseur de croissance',
  nav: [
    { label: 'Accueil', href: '#hero' },
    { label: 'À propos', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Événement', href: '#event' },
    { label: 'Partenaires', href: '#partners' },
    { label: 'Impact', href: '#impact' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ],
  ctas: {
    primary: { label: "S'inscrire à l'événement", href: '#event' }
  },
  hero: {
    title: 'Insertion des jeunes et accompagnement RH des TPE en Afrique',
    subtitle: "Créer des passerelles entre chercheurs d’emploi, écoles et entreprises pour un avenir inclusif et performant.",
    image: './assets/hero-visual.png',
    imageAlt: 'Rencontre entre jeunes talents et entreprises',
    ctas: [
      { label: "Je suis candidat", href: '#event', variant: 'primary' },
      { label: "Je suis entreprise", href: '#contact', variant: 'ghost' }
    ]
  },
  about: `Depuis 2023, Égalité Pour Tous agit pour l'insertion professionnelle des jeunes et l’accompagnement RH des TPE en Afrique.`,
  mission: `Créer des passerelles concrètes entre les chercheurs d’emploi, les établissements scolaires et les entreprises, pour bâtir un avenir professionnel plus inclusif, durable et performant.`,
  whatWeDo: [
    'Programmes d’insertion professionnelle dans les écoles de formation',
    'Coaching & préparation à l’emploi pour les jeunes',
    'Appui RH (recrutement, formation, organisation) pour les TPE/PME',
    "Événements d’impact : Journées de l’Emploi & de la Formation, forums, tables rondes",
    'Médias pour l’emploi : émissions radio & TV accessibles à tous'
  ],
  services: [
    { title: 'Coaching candidats', description: 'CV, lettres de motivation, simulation d’entretiens, stratégie de recherche d’emploi et de stage.' },
    { title: 'Recrutement TPE/PME', description: 'Sourcing, présélection, entretiens structurés et onboarding adapté aux réalités locales.' },
    { title: 'Formation & RH', description: 'Ateliers pratiques, upskilling, organisation RH agile et performance durable.' }
  ],
  event: {
    title: "Forum Emploi & Stage",
    subtitle: 'Un événement pour connecter les chercheurs d’emploi et de stage avec des entreprises présentes sur place.',
    date: 'Samedi 12 Octobre 2025, 09h00 – 17h00',
    location: 'Douala, Cameroun',
    description: "Ateliers express, coaching CV, entretiens flash et rencontres directes avec des recruteurs. Venez décrocher votre emploi ou votre stage !",
    ctas: [
      { label: "Je m'inscris (candidat)", href: '#', variant: 'primary' },
      { label: 'Devenir partenaire', href: '#contact', variant: 'ghost' }
    ],
    audience: [ 'Jeunes diplômés et étudiants', 'Chercheurs de stage et d’emploi', 'Entreprises, TPE/PME, recruteurs' ],
    benefits: [ 'Coaching express', 'Accès direct aux recruteurs', 'Opportunités d’emploi et de stage', 'Réseautage et conseils pratiques' ]
  },
  partners: [
    { name: 'Entreprise A', logo: '', url: '#' },
    { name: 'Université B', logo: '', url: '#' },
    { name: 'ONG C', logo: '', url: '#' },
    { name: 'Média D', logo: '', url: '#' },
    { name: 'Entreprise E', logo: '', url: '#' }
  ],
  stats: [
    { label: 'Personnes insérées depuis 2020', value: 1000 },
    { label: 'Auditeurs & téléspectateurs/mois', value: 5000 },
    { label: 'Entreprises partenaires', value: 50 },
    { label: 'Événements organisés', value: 25 }
  ],
  faq: [
    { q: "Qui peut participer à l’événement ?", a: 'Tous les chercheurs d’emploi et de stage, ainsi que les entreprises souhaitant recruter ou se faire connaître.' },
    { q: "Comment m’inscrire ?", a: "Cliquez sur le bouton d’inscription ci-dessus. Vous recevrez un email de confirmation avec les détails." },
    { q: "Le forum est-il payant ?", a: "La participation candidats est gratuite. Les entreprises partenaires peuvent choisir une formule de soutien." }
  ],
  contact: {
    email: 'contact@egalitepourtous.org',
    phone: '+237 6xx xxx xxx',
    socials: [
      { label: 'Facebook', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'YouTube', href: '#' }
    ]
  }
};