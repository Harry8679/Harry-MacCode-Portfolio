import Link from "next/link";
import { casquettes, profile } from "@/data/profile";
import { projets } from "@/data/projects";

export default function Home() {
  return (
    <>
      <section className="fade-up flex min-h-[70vh] flex-col justify-center">
        <p className="glass mb-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-sm text-white/70">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          {profile.titre}
        </p>
        <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">
          Bonjour, je suis <span className="text-gradient">{profile.nomComplet}</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/70">{profile.accroche}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
          >
            Me contacter
          </Link>
          <Link
            href="/parcours"
            className="glass rounded-xl px-6 py-3 font-semibold transition hover:bg-white/10"
          >
            Voir mon parcours
          </Link>
        </div>
        <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5">
              <dd className="font-display text-4xl font-bold text-gradient">{s.valeur}</dd>
              <dt className="mt-1 text-sm text-white/60">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-24">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Quatre casquettes</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {casquettes.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="glass card-hover group relative overflow-hidden rounded-3xl p-8"
            >
              <div
                className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-linear-to-br ${c.couleur} opacity-30 blur-2xl transition group-hover:opacity-60`}
              />
              <span className="text-4xl">{c.icone}</span>
              <h3 className="mt-4 font-display text-2xl font-semibold">{c.nom}</h3>
              <p className="mt-2 text-white/65">{c.resume}</p>
              <span className="mt-6 inline-block text-sm text-white/80 transition group-hover:translate-x-1">
                Découvrir →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Entreprises & projets</h2>
          <Link href="/entreprises" className="text-sm text-cyan-300 hover:underline">
            Tout voir →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projets.map((p) => (
            <article key={p.nom} className="glass card-hover rounded-3xl p-6">
              <p className="text-xs uppercase tracking-widest text-white/50">{p.type}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{p.nom}</h3>
              <p className="mt-2 text-sm text-white/65">{p.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
