export type Employeur = {
  nom: string;
  logo?: string; // fichier dans public/logos/, ex. "/logos/sncf.png" (laisser vide = nom affiché à la place)
  periode: string;
  poste: string;
};

// Palmarès : les entreprises où tu es passé. Remplace les "À compléter".
export const employeurs: Employeur[] = [
  {
    nom: "Bouygues Telecom",
    logo: "/logos/bouygues-telecom.png",
    periode: "À compléter",
    poste: "À compléter", // absent de ton CV : confirme la période et le poste
  },
  {
    nom: "SNCF",
    logo: "/logos/sncf.png",
    periode: "2019 – 2021",
    poste: "Développeur logiciel (mission via Capgemini)",
  },
  {
    nom: "Capgemini",
    logo: "/logos/capgemini.png",
    periode: "2019 – 2022",
    poste: "Développeur, missions chez SNCF, L'Oréal et CNAM",
  },
  {
    nom: "L'Oréal",
    logo: "/logos/loreal.png",
    periode: "2021 – 2022",
    poste: "Développeur full stack (mission via Capgemini)",
  },
  {
    nom: "CNAM",
    logo: "/logos/cnam.png",
    periode: "2022",
    poste: "Développeur full stack (mission via Capgemini)",
  },
  {
    nom: "BPCE",
    logo: "/logos/bpce.png",
    periode: "2023",
    poste: "Développeur full stack",
  },
  {
    nom: "IGN",
    logo: "/logos/ign.png",
    periode: "2025",
    poste: "Développeur full stack (mission via Smile)",
  },
];