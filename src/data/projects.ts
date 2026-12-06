export type Projet = {
  nom: string;
  type: string;
  description: string;
  statut: string;
  stack?: string[];
  lien?: string; // laisser vide tant que le site n'est pas en ligne
};

// Pour ajouter un projet : copie un bloc et modifie-le. Pas de base de données nécessaire.
export const projets: Projet[] = [
  {
    nom: "Ingementor",
    type: "Plateforme de soutien scolaire",
    description: "Plateforme web de soutien scolaire et de tutorat.",
    statut: "En développement",
    stack: ["Symfony", "React", "TypeScript"],
  },
  {
    nom: "SavoirVivant",
    type: "E-commerce de livres",
    description:
      "Boutique pour vendre mes livres en format papier, en format numérique ou via un abonnement, avec un lecteur PDF enrichi (annotations, surlignage, notes).",
    statut: "En développement",
  },
  {
    nom: "math∞press",
    type: "Maison d'édition",
    description: "Collections de manuels de mathématiques, physique-chimie et informatique.",
    statut: "Actif",
  },
];
