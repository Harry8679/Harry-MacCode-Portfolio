export type Etape = {
  periode: string;
  titre: string;
  lieu: string;
  detail?: string;
};

export const parcoursAcademique: Etape[] = [
  {
    periode: "2010 – 2013",
    titre: "Classes préparatoires MPSI / MP",
    lieu: "Lycée National Léon M'BA, Libreville (Gabon)",
    detail: "Mathématiques, physique et sciences de l'ingénieur.",
  },
  {
    periode: "2013 – 2016",
    titre: "Diplôme d'ingénieur",
    lieu: "ISEP, École Supérieure d'Électronique de Paris",
    detail: "Spécialité : communications sans fil et traitement du signal.",
  },
  {
    periode: "2016 – 2017",
    titre: "Mastère spécialisé",
    lieu: "Télécom ParisTech",
    detail: "Télécom, statistiques et probabilités.",
  },
];

export const parcoursPro: Etape[] = [
  {
    periode: "Juillet 2024 – aujourd'hui",
    titre: "Fondateur & Développeur Full Stack / Ingénieur IA",
    lieu: "Activité indépendante — Agence Code",
    detail:
      "Chatbot RAG (pgvector, API Anthropic), agents LangGraph.js, serveurs MCP, SavoirVivant, Transkage.",
  },
  {
    periode: "Février 2025 – Août 2025",
    titre: "Développeur Full Stack",
    lieu: "Smile (ESN), client IGN",
    detail: "Application cartographique en couches : Symfony, React, PostgreSQL, API REST.",
  },
  {
    periode: "Janvier 2023 – Août 2023",
    titre: "Développeur Full Stack",
    lieu: "BPCE",
    detail: "Maintenance de 4 applications internes bancaires : Node.js, React.",
  },
  {
    periode: "Février 2022 – Novembre 2022",
    titre: "Développeur Full Stack",
    lieu: "Capgemini, client CNAM",
    detail: "Plateforme de qualification des dossiers salariés : Symfony 4, Vue.js 2, MySQL.",
  },
  {
    periode: "Avril 2021 – Février 2022",
    titre: "Développeur Full Stack",
    lieu: "Capgemini, client L'Oréal",
    detail: "Scan de QR codes produits et crawler d'agrégation en TDD : Node.js, React.",
  },
  {
    periode: "Mars 2019 – Mars 2021",
    titre: "Développeur Logiciel",
    lieu: "Capgemini, client SNCF",
    detail: "Applications de suivi des voies et itinéraires (Java EE), monitoring en Node.js, scripts Python.",
  },
  {
    periode: "En cours",
    titre: "Fondateur — math∞press",
    lieu: "Maison d'édition",
    detail: "Collection de manuels de mathématiques, physique-chimie et informatique.",
  },
  {
    periode: "En cours",
    titre: "Formateur & soutien scolaire",
    lieu: "Cours particuliers",
    detail: "Mathématiques, physique-chimie, informatique.",
  },
];