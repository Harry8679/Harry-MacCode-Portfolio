type Props = {
  eyebrow: string;
  titre: string;
  intro: string;
};

export default function PageHeader({ eyebrow, titre, intro }: Props) {
  return (
    <header className="fade-up mb-16 max-w-3xl">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl font-bold md:text-6xl">{titre}</h1>
      <p className="mt-5 text-lg text-white/65">{intro}</p>
    </header>
  );
}
