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
    amazon: "https://www.amazon.fr/Apprendre-Maths-Autrement-chapitres-exercices/dp/B0GXB5MYN9/ref=sr_1_1?crid=15SDIUTCL3F11&dib=eyJ2IjoiMSJ9.uT6XtZCQTXzBQ641WWIiQUTjKKQeP22MN77mr0MrCE81OCO34ZcS_6Otegbilcuz-h_-LYzuPbc8goBprjeuG_aYgOnTUc387nPrwoQYSQ_oie9_EMF0Kgp4n5wLZySpppgtDDcyevXxROoAOKDWgD-8RRXfJLx1ZI9qxZvn1aYTT3v_H0ajxd-jRe2ih1WdiVvzRxOuLa5rfdEoQo7Ae5ScnzYQFQor5uk0SZ5SiK2cxk05zNRT0Ybn7eirjrOXy-aYMdPOrMDnqI6ol6lLmPOW4yuZJQnZPkOvJn38yPM.8SrkFPqDdECH-9P-TkJAcQI8JaTWRuhvzFVP5LVO5v4&dib_tag=se&keywords=remise+a+niveau+math%C3%A9matiques&qid=1796644014&sprefix=remise+a+niveau%2Caps%2C97&sr=8-1",
  },
  {
    titre: "Mathématiques Vivantes – Terminale Édition Excellence: 38 chapitres de cours développés, exemples guidés et 25 exercices corrigés par chapitre",
    domaine: "Mathématiques",
    cover: "/covers/maths_terminale_excellence.jpg",
    amazon: "https://www.amazon.fr/Math%C3%A9matiques-Vivantes-Terminale-Excellence-d%C3%A9velopp%C3%A9s/dp/B0HQDMQWPD/ref=sr_1_12?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=PSP7OVEGHUV8&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeXkeG7trz1zb4spF8E9w3UNpYuh8hnToFVIpCfisRfmsmADRQ_dmzT8KG6-H6pzzzpTb516RS1dA3GV3e7U9XnnnPTBEtGPazsrqh7P_dEYzT-1UE-AbYciCSwLCRcIUYWmcINMroZ_9rG7S9F3j_zkown3uTzs2TWTRTjzgOdBmFj7aprdgHElIyDN5t538aR93Y6fiHp8c6hLdeXvNh1ICx1CWkXw9msRd3FHqkOgJw6V8EvX8PHwffYqAwp1678.bbhmD3ws-bOvrxbpjLvszdNzAdPzTiiU7W4c2nAoaY8&dib_tag=se&keywords=harry+maccode&qid=1796642675&sprefix=harry+maccode%2Caps%2C96&sr=8-12",
  },
  {
    titre: "Mathématiques Terminale - Tome 1 : Analyse: Du Bac aux Grandes Écoles - Cours, 480 exercices corrigés, 40 problèmes niveau concours, 5 annales (Gabon, Cameroun, France) - Édition Ingénieurs",
    domaine: "Mathématiques",
    cover: "/covers/maths_analyse_terminale.jpg",
    amazon: "https://www.amazon.fr/Math%C3%A9matiques-Terminale-exercices-probl%C3%A8mes-Ing%C3%A9nieurs/dp/B0HHRX1KQ3/ref=sr_1_1?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3K1ZJF58CTJHN&dib=eyJ2IjoiMSJ9.jTATleJuX4tdnk3PTbubUYft7DSiS13vXdNO3tJmEWYadTAAy5w-g-DxHMSb57xiMjdSGngP-wsFpMptx4_reqHrirLMCTfC8zdJIvZPa5TySEk87LfuK-HCDGEBsASG65_G6jvtmwYhhyD7HVZMCDRm6cJFSt7YwC74dmrq6rCcPR16z7amuAi2bHiqolDcHMKB5JNOX6Zr4RR5kRBwq8drh7kaIAR83H64NYCyP6tj-_9Fdvt6IPrmv6N7Tb2cqv8iIc9B4GLHRGOTAxtied3bGkJO7OdGpPAFVnsur4g.IHN1a55s0puav_LikEB7LWfiC4bpSlAYlWVnKCsFsgQ&dib_tag=se&keywords=Math%C3%A9matiques+Terminale+-+Tome+%21&qid=1796643132&sprefix=math%C3%A9matiques+terminale+-+tome+%2Caps%2C77&sr=8-1",
  },
  {
    titre: "Mathématiques Terminale - Tome 2 : Algèbre et Géométrie: Du Bac aux Grandes Écoles - Cours, 380 exercices corrigés, 30 problèmes niveau concours, 4 annales (Gabon, Cameroun) - Édition Ingénieurs",
    domaine: "Mathématiques",
    cover: "/covers/maths_analyse_terminale.jpg",
    amazon: "https://www.amazon.fr/Math%C3%A9matiques-Terminale-G%C3%A9om%C3%A9trie-exercices-Ing%C3%A9nieurs/dp/B0HHT17B5F/ref=sr_1_16?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=PSP7OVEGHUV8&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeXkeG7trz1zb4spF8E9w3UNpYuh8hnToFVIpCfisRfmsmADRQ_dmzT8KG6-H6pzzzpTb516RS1dA3GV3e7U9XnnnPTBEtGPazsrqh7P_dEYzT-1UE-AbYciCSwLCRcIUYWmcINMroZ_9rG7S9F3j_zkown3uTzs2TWTRTjzgOdBmFj7aprdgHElIyDN5t538aR93Y6fiHp8c6hLdeXvNh1ICx1CWkXw9msRd3FHqkOgJw6V8EvX8PHwffYqAwp1678.bbhmD3ws-bOvrxbpjLvszdNzAdPzTiiU7W4c2nAoaY8&dib_tag=se&keywords=harry+maccode&qid=1796642675&sprefix=harry+maccode%2Caps%2C96&sr=8-16",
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