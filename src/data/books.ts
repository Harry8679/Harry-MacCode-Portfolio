export const domaines = [
  "Mathématiques",
  "Physique-chimie",
  "Informatique",
  "Théologie",
  "Intelligence Artificielle",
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
    titre: "Maths Vivantes: Le Tout-en-Un 6e à Terminale : cours, méthode V-A-K et 430 exercices corrigés (Brevet, épreuve anticipée, Bac)",
    domaine: "Mathématiques",
    cover: "/covers/maths_base.jpg",
    amazon: "https://www.amazon.fr/Maths-Vivantes-Tout-en-Terminale-exercices/dp/B0H9YWLP37/ref=sr_1_6?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1SAMVDDX4OBO3&dib=eyJ2IjoiMSJ9.XqAysJaDm_102y4TcZmL_9fkItKhJ0x6LbsFtEvEZGIg-re497SJqxKZzjlluuAryAVGrsyITVvn_p6klCw-eNPGG0EpdChLSbwAKbob04DsGkNf-O7ctKVMHlLoAXCYm9CUdFnye6TD7GSJ5NRI7v3OFI-LzcYciqUCuIkYJjjCe9sLvYnem8o4Fe8RZBkd4qZ_pMyXQPq-TOuy_fDPHeQanX0xN6imWNX7uUrzode6k81XsX6EA7qHYfFNJ695Ik20GBkgKqI4qQDTi5t40qbHaBAK9fpDAurx4B307sE.xrdma6sn9gwuOrYuXkjrXrK3taViwFh_PPXddvgk-mY&dib_tag=se&keywords=Harry+maccode+maths&qid=1796641141&sprefix=harry+maccode+maths%2Caps%2C490&sr=8-6",
  },
  {
    titre: "Apprendre les Maths Autrement : Remise à Niveau : Du Collège au Bac: De Zéro au Bac en Maths — 26 chapitres, 390 exercices corrigés",
    domaine: "Mathématiques",
    cover: "/covers/maths_remise_a_niveau.jpg",
    amazon: "https://m.media-amazon.com/images/I/61acGhvsH2L._AC_AIweblab1378949,T3_FMavif_SF640,640_PQ60_.jpg?aicid=productui-image-1",
  },
  {
    titre: "Mathématiques Terminale - Tome 1 : Analyse: Du Bac aux Grandes Écoles - Cours, 480 exercices corrigés, 40 problèmes niveau concours, 5 annales (Gabon, Cameroun, France) - Édition Ingénieurs",
    domaine: "Mathématiques",
    cover: "/covers/maths_analyse_terminale.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Mathématiques Terminale - Tome 1 : Analyse: Du Bac aux Grandes Écoles - Cours, 480 exercices corrigés, 40 problèmes niveau concours, 5 annales (Gabon, Cameroun, France) - Édition Ingénieurs",
    domaine: "Mathématiques",
    cover: "/covers/maths_analyse_terminale.jpg",
    amazon: "https://www.amazon.fr/dp/XXXXXXXXXX",
  },
  {
    titre: "Mathématiques Terminale - Tome 2 : Algèbre et Géométrie: Du Bac aux Grandes Écoles - Cours, 380 exercices corrigés, 30 problèmes niveau concours, 4 annales (Gabon, Cameroun) - Édition Ingénieurs",
    domaine: "Mathématiques",
    cover: "/covers/maths_analyse_terminale.jpg",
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

  // Intelligence Artificielle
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