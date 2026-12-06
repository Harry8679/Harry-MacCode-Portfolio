import PageHeader from "@/components/PageHeader";
import { projets } from "@/data/projects";

export const metadata = { title: "Entreprises & projets" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Entreprises"
        titre="Ce que je construis"
        intro="Mes projets d'entreprise. D'autres s'ajouteront au fil du temps."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projets.map((p) => (
          <article key={p.nom} className="glass card-hover rounded-3xl p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-widest text-white/50">{p.type}</p>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">{p.statut}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold text-gradient">{p.nom}</h2>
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
    </>
  );
}
