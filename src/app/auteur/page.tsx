import PageHeader from "@/components/PageHeader";
import { domaines, livres } from "@/data/books";
import { profile } from "@/data/profile";

export const metadata = { title: "Auteur" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Casquette 04"
        titre="Auteur"
        intro={`Plus de 50 livres, publiés sous mon nom et sous le pseudonyme ${profile.pseudoAuteur}.`}
      />
      {domaines.map((d) => {
        const items = livres.filter((l) => l.domaine === d);
        if (items.length === 0) return null;
        return (
          <section key={d} className="mb-14">
            <h2 className="mb-6 font-display text-2xl font-semibold">{d}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((l) => (
                <article key={l.titre} className="glass card-hover flex flex-col rounded-2xl p-6">
                  {l.cover && (
                    <img src={l.cover} alt={l.titre} className="mb-4 aspect-[3/4] w-full rounded-xl object-cover" />
                  )}
                  <h3 className="font-semibold leading-snug">{l.titre}</h3>
                  <div className="mt-auto pt-6 text-sm">
                    {l.amazon ? (
                      <a href={l.amazon} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                        Voir sur Amazon →
                      </a>
                    ) : (
                      <span className="text-white/40">Lien Amazon à venir</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
