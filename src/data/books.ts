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
  cover?: string; // chemin dans public/covers/, ex. "/covers/python-vivant.jpg"
  amazon?: string; // lien Amazon, ex. "https://www.amazon.fr/dp/B0XXXXXXXX"
};

// Remplace les liens XXXXXXXXXX par les ASIN réels et les images par tes couvertures.
export const livres: Livre[] = [
  // Mathématiques
  {
    titre: "Mathématiques Vivantes CM1 Excellence",
    domaine: "Mathématiques",
    cover: "/covers/maths-cm1.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Mathématiques Vivantes CM2 Excellence",
    domaine: "Mathématiques",
    cover: "/covers/maths-cm2.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Mathématiques Vivantes Terminale — Édition Excellence",
    domaine: "Mathématiques",
    cover: "/covers/maths-terminale.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Probabilités, dénombrements et statistiques Vivants",
    domaine: "Mathématiques",
    cover: "/covers/probabilites.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Équations différentielles vivantes",
    domaine: "Mathématiques",
    cover: "/covers/equations-differentielles.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Le Grand Livre des Défis Mathématiques",
    domaine: "Mathématiques",
    cover: "/covers/defis-maths.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },

  // Physique-chimie
  {
    titre: "Physique-chimie Première et Terminale",
    domaine: "Physique-chimie",
    cover: "/covers/physique-chimie.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },

  // Informatique
  {
    titre: "Python Vivant — initiation pour débutants",
    domaine: "Informatique",
    cover: "/covers/python-vivant.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Algorithmique Vivante — pseudo-code et Python",
    domaine: "Informatique",
    cover: "/covers/algorithmique.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "De la case au code — Excel & VBA",
    domaine: "Informatique",
    cover: "/covers/excel-vba.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Agents Vivants — agents IA en TypeScript",
    domaine: "Informatique",
    cover: "/covers/agents-vivants.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },

  // Théologie
  {
    titre: "Dieu ne s'étudie pas, il se révèle",
    domaine: "Théologie",
    cover: "/covers/dieu-se-revele.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "La dîme sous la grâce",
    domaine: "Théologie",
    cover: "/covers/dime.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },

  // Autres
  {
    titre: "Gabon Vivant — Le Roman d'une Terre",
    domaine: "Autres",
    cover: "/covers/gabon-vivant.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "La Bourse de zéro",
    domaine: "Autres",
    cover: "/covers/bourse-de-zero.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
];