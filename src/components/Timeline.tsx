import type { Etape } from "@/data/parcours";

export default function Timeline({ etapes }: { etapes: Etape[] }) {
  return (
    <ol className="ml-3 border-l border-white/10">
      {etapes.map((e) => (
        <li key={e.titre} className="relative mb-10 ml-8">
          <span className="absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full bg-linear-to-r from-violet-400 to-cyan-400 ring-4 ring-[#07070d]" />
          <p className="text-sm text-cyan-300">{e.periode}</p>
          <h3 className="mt-1 font-display text-xl font-semibold">{e.titre}</h3>
          <p className="text-white/60">{e.lieu}</p>
          {e.detail && <p className="mt-2 text-white/70">{e.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
