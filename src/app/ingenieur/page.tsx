import PageHeader from "@/components/PageHeader";
import Timeline from "@/components/Timeline";
import { parcoursAcademique } from "@/data/parcours";

export const metadata = { title: "Ingénieur" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Casquette 01"
        titre="Ingénieur"
        intro="Classes préparatoires, puis formations d'ingénieur à l'ISEP et à Télécom ParisTech. [Texte à personnaliser]"
      />
      <Timeline etapes={parcoursAcademique} />
    </>
  );
}
