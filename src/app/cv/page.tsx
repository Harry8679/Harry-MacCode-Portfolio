import PageHeader from "@/components/PageHeader";

export const metadata = { title: "CV" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="CV"
        titre="Mon CV"
        intro="Consultez mon CV ci-dessous ou téléchargez-le au format PDF."
      />

      <div className="mb-6 flex flex-wrap gap-4">
        <a
          href="/cv/cv.pdf"
          download
          className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
        >
          Télécharger le CV (PDF)
        </a>
        <a href="/cv/cv.pdf" target="_blank" rel="noopener noreferrer" className="glass rounded-xl px-6 py-3 font-semibold transition hover:bg-white/10">
          Ouvrir dans un nouvel onglet
        </a>
      </div>

      <iframe
        src="/cv/cv.pdf"
        title="CV"
        className="glass h-[80vh] w-full rounded-3xl"
      />
      <p className="mt-4 text-sm text-white/50">
        Si le CV ne s'affiche pas dans la page (certains téléphones), utilise le bouton « Ouvrir dans un nouvel onglet ».
      </p>
    </>
  );
}