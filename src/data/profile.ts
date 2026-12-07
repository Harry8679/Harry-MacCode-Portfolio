// ⚠️ Toutes les données personnelles sont ici. Cherche "TODO" et remplace.
export const profile = {
  prenom: "Harry MacCode", // Nom court (logo, menu)
  nomComplet: "Ariel Rudolph Harry EBANG MEZUI ME MVE", // TODO: vérifier l'affichage souhaité
  pseudoAuteur: "Harry MacCode",
  titre: "Ingénieur · Développeur · Formateur · Auteur",
  accroche:
    "Je conçois des applications web et mobiles, j'enseigne les mathématiques, la physique, la chimie et l'informatique, et j'écris des livres pour apprendre autrement.",
  localisation: "Région parisienne",
  email: "contact@votre-domaine.fr", // TODO
  telephone: "+33 6 00 00 00 00", // TODO
  siteUrl: "https://votre-domaine.fr", // TODO: l'URL réelle une fois en ligne
  linkedin: "", // TODO: laisser vide pour masquer
  github: "", // TODO: laisser vide pour masquer

  stats: [
    { valeur: "10+", label: "ans d'expérience dev" },
    { valeur: "50+", label: "livres publiés" },
    { valeur: "3", label: "marques & projets lancés" },
  ],

  // Ce que tu apprends en ce moment (affiché sur la page Développeur)
  apprentissage: ["Docker", "Kubernetes", "AWS", "Google Cloud Platform", "Ingénierie IA"],
};

export const casquettes = [
  {
    slug: "ingenieur",
    nom: "Ingénieur",
    icone: "⚙️",
    resume: "Classes préparatoires puis formations d'ingénieur : une base scientifique solide.",
    couleur: "from-amber-400 to-orange-500",
  },
  {
    slug: "developpeur",
    nom: "Développeur",
    icone: "💻",
    resume: "Full-stack web et mobile depuis une dizaine d'années, du front au back.",
    couleur: "from-cyan-400 to-blue-500",
  },
  {
    slug: "formateur",
    nom: "Formateur",
    icone: "🎓",
    resume: "Maths, physique-chimie, informatique et formations tech.",
    couleur: "from-emerald-400 to-teal-500",
  },
  {
    slug: "auteur",
    nom: "Auteur",
    icone: "📚",
    resume: "Plus de 50 livres, des mathématiques à la théologie.",
    couleur: "from-fuchsia-400 to-violet-500",
  },
];

export const stackDev = [
  { categorie: "Front-end", items: ["React", "React Native", "TypeScript", "Tailwind CSS"] },
  { categorie: "Back-end", items: ["Node.js", "Symfony", "MySQL"] },
];

export const formations = [
  {
    categorie: "Tech & bureautique",
    items: ["Développement web", "Développement mobile", "React & TypeScript", "Node.js", "Python", "Excel", "VBA"],
  },
  {
    categorie: "Soutien scolaire",
    items: ["Mathématiques", "Physique", "Chimie", "Informatique"],
  },
];
