import PageHeader from "@/components/PageHeader";
import { profile, stackDev } from "@/data/profile";

export const metadata = { title: "Développeur" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Casquette 02"
        titre="Développeur web & mobile"
        intro="Environ 10 ans d'expérience en full-stack, du front-end au back-end, jusqu'aux applications mobiles."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {stackDev.map((g) => (
          <div key={g.categorie} className="glass card-hover rounded-3xl p-8">
            <h2 className="font-display text-xl font-semibold">{g.categorie}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li key={i} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="glass mt-6 rounded-3xl p-8">
        <h2 className="font-display text-xl font-semibold">En apprentissage</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {profile.apprentissage.map((i) => (
            <li key={i} className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
              {i}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
