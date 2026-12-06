export type Etape = {
  periode: string;
  titre: string;
  lieu: string;
  detail?: string;
};

// TODO: compléter les dates, intitulés exacts et spécialités
export const parcoursAcademique: Etape[] = [
  {
    periode: "Dates à compléter",
    titre: "Classes préparatoires MPSI / MP",
    lieu: "Lycée à compléter",
    detail: "Mathématiques, physique et sciences de l'ingénieur.",
  },
  {
    periode: "Dates à compléter",
    titre: "Diplôme d'ingénieur",
    lieu: "ISEP",
    detail: "Spécialité à compléter.",
  },
  {
    periode: "Dates à compléter",
    titre: "Formation d'ingénieur",
    lieu: "Télécom ParisTech",
    detail: "Diplôme et spécialité à compléter.",
  },
];

export const parcoursPro: Etape[] = [
  {
    periode: "Depuis environ 10 ans",
    titre: "Développeur full-stack Senior",
    lieu: "Entreprise(s) à compléter",
    detail: "Node.js, React, React Native, TypeScript, Symfony, Tailwind CSS.",
  },
  {
    periode: "En cours",
    titre: "Fondateur — math∞press",
    lieu: "Maison d'édition",
    detail: "Collection de manuels de mathématiques, physique-chimie et informatique.",
  },
  {
    periode: "En cours",
    titre: "Fondateur — SavoirVivant",
    lieu: "E-commerce",
    detail: "Vente de livres en format papier, numérique et abonnement.",
  },
  {
    periode: "En cours",
    titre: "Formateur & soutien scolaire",
    lieu: "Cours particuliers",
    detail: "Mathématiques, physique-chimie, informatique.",
  },
];
