import PageHeader from "@/components/PageHeader";
import { employeurs } from "@/data/employeurs";
import { projets } from "@/data/projects";

export const metadata = { title: "Entreprises & projets" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Entreprises"
        titre="Mon parcours et mes projets"
        intro="Les entreprises où j'ai travaillé, puis les entreprises que je construis."
      />

      <section className="mb-20">
        <h2 className="mb-8 font-display text-2xl font-semibold">Mon palmarès</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {employeurs.map((e) => (
            <article key={e.nom} className="glass card-hover flex flex-col items-start rounded-3xl p-6">
              <div className="flex h-16 w-full items-center">
                {e.logo ? (
                  <img src={e.logo} alt={e.nom} className="h-12 max-w-[60%] object-contain object-left" />
                ) : (
                  <span className="font-display text-xl font-bold">{e.nom}</span>
                )}
              </div>
              <p className="mt-4 text-sm text-cyan-300">{e.periode}</p>
              <p className="mt-1 text-white/70">{e.poste}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-8 font-display text-2xl font-semibold">Mes entreprises</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projets.map((p) => (
            <article key={p.nom} className="glass card-hover rounded-3xl p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-widest text-white/50">{p.type}</p>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">{p.statut}</span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold text-gradient">{p.nom}</h3>
              <p className="mt-3 text-white/70">{p.description}</p>
              {p.stack && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
                      {s}
                    </li>
                  ))}
                </ul>
              )}
              {p.lien && (
                <a href={p.lien} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-cyan-300 hover:underline">
                  Visiter le projet →
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}