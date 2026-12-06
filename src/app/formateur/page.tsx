import PageHeader from "@/components/PageHeader";
import { formations } from "@/data/profile";

export const metadata = { title: "Formateur" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Casquette 03"
        titre="Formateur"
        intro="Je transmets les mathématiques, la physique-chimie et l'informatique, et j'anime des formations tech."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {formations.map((f) => (
          <section key={f.categorie} className="glass card-hover rounded-3xl p-8">
            <h2 className="font-display text-xl font-semibold">{f.categorie}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {f.items.map((i) => (
                <li key={i} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm">
                  {i}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
