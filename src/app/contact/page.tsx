import PageHeader from "@/components/PageHeader";
import QrCode from "@/components/QrCode";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/profile";

export const metadata = { title: "Contact" };

export default function Page() {
  const infos: [string, string][] = [
    ["Email", profile.email],
    ["Téléphone", profile.telephone],
    ["Localisation", profile.localisation],
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
  ];
  const visibles = infos.filter(([, valeur]) => valeur);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        titre="Parlons-en."
        intro="Scannez le QR code de la carte pour enregistrer mes coordonnées directement dans votre téléphone, ou écrivez-moi via le formulaire."
      />

      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="glass space-y-5 rounded-3xl p-8">
            {visibles.map(([label, valeur]) => (
              <div key={label}>
                <p className="text-xs uppercase tracking-widest text-white/45">{label}</p>
                <p className="mt-1 text-lg">{valeur}</p>
              </div>
            ))}
            <a
              href="/vcard"
              className="mt-4 inline-block rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:scale-105"
            >
              Télécharger le contact (.vcf)
            </a>
          </div>

          <div className="card-hover relative overflow-hidden rounded-3xl bg-linear-to-br from-violet-500 via-cyan-400 to-amber-300 p-8 text-black">
            <p className="font-display text-3xl font-bold">{profile.nomComplet}</p>
            <p className="mt-1 text-black/70">{profile.titre}</p>
            <div className="mt-10 flex items-end justify-between gap-6">
              <div className="space-y-1 text-sm text-black/80">
                <p>{profile.email}</p>
                <p>{profile.telephone}</p>
                <p>{profile.siteUrl.replace(/^https?:\/\//, "")}</p>
              </div>
              <div className="rounded-xl bg-white p-2">
                <QrCode value={`${profile.siteUrl}/vcard`} size={112} />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-6 font-display text-2xl font-semibold">Envoyer un message</h2>
          <ContactForm />
        </div>
      </div>
    </>
  );
}