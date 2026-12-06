export const domaines = [
  "Mathématiques",
  "Physique-chimie",
  "Informatique",
  "Théologie",
  "Autres",
] as const;

export type Domaine = (typeof domaines)[number];

export type Livre = {
  titre: string;
  domaine: Domaine;
  amazon?: string; // TODO: coller le lien Amazon de chaque livre
};

// TODO: vérifier les statuts (certains titres étaient encore en cours de rédaction)
export const livres: Livre[] = [
  { titre: "Mathématiques Vivantes — Édition Excellence (du CM1 à la Terminale)", domaine: "Mathématiques" },
  { titre: "PyMath Vivant — Tomes 1 à 3 : les maths par le code Python", domaine: "Mathématiques" },
  { titre: "Livres de prépa Mines-Ponts (maths PC, physique-chimie MP)", domaine: "Mathématiques" },
  { titre: "Physique-chimie Première et Terminale", domaine: "Physique-chimie" },
  { titre: "Python Vivant — initiation pour débutants", domaine: "Informatique" },
  { titre: "De la case au code — Excel & VBA", domaine: "Informatique" },
  { titre: "Dieu ne s'étudie pas, il se révèle", domaine: "Théologie" },
  { titre: "La dîme sous la grâce", domaine: "Théologie" },
  { titre: "Gabon Vivant — Le Roman d'une Terre", domaine: "Autres" },
];
