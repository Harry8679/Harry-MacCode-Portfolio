export type Etape = {
  periode: string;
  titre: string;
  lieu: string;
  detail?: string;
};

// Remplace les textes entre crochets [ ] et les "À compléter" par tes informations.
export const parcoursAcademique: Etape[] = [
  {
    periode: "[Années à compléter]",
    titre: "Classes préparatoires MPSI / MP",
    lieu: "Lycée National Léon M'BA, Libreville (Gabon)",
    detail: "Mathématiques, physique et sciences de l'ingénieur.",
  },
  {
    periode: "[Années à compléter]",
    titre: "Ingénieur Télécom",
    lieu: "ISEP",
    detail: "Spécialité : communications sans fil et traitement du signal.",
  },
  {
    periode: "[Années à compléter]",
    titre: "Mastère spécialisé Télécom, Statistiques, Probabilités",
    lieu: "Télécom ParisTech",
    detail: "[Vérifier l'intitulé officiel du mastère]",
  },
];

// Pour chaque expérience : periode = "2016 – 2020" (ou "2016 – aujourd'hui"),
// titre = ton intitulé de poste, lieu = nom de l'entreprise, detail = une phrase sur tes missions et technos.
export const parcoursPro: Etape[] = [
  {
    periode: "[Date début] – [Date fin ou aujourd'hui]",
    titre: "Développeur full-stack Senior",
    lieu: "[Nom de l'entreprise 1]",
    detail: "[Missions et technologies utilisées]",
  },
  {
    periode: "[Date début] – [Date fin]",
    titre: "[Intitulé du poste précédent]",
    lieu: "[Nom de l'entreprise 2]",
    detail: "[Missions et technologies utilisées]",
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