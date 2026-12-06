import PageHeader from "@/components/PageHeader";
import Timeline from "@/components/Timeline";
import { parcoursAcademique, parcoursPro } from "@/data/parcours";

export const metadata = { title: "Parcours" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Parcours"
        titre="Du prépa à la production"
        intro="Une formation scientifique, puis une carrière de développeur, d'entrepreneur et de formateur."
      />
      <div className="grid gap-16 md:grid-cols-2">
        <section>
          <h2 className="mb-10 font-display text-2xl font-semibold">Académique</h2>
          <Timeline etapes={parcoursAcademique} />
        </section>
        <section>
          <h2 className="mb-10 font-display text-2xl font-semibold">Professionnel</h2>
          <Timeline etapes={parcoursPro} />
        </section>
      </div>
    </>
  );
}
