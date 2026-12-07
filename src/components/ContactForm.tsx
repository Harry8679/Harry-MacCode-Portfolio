"use client";

import { useActionState } from "react";
import { envoyerContact, type ContactState } from "@/app/contact/actions";

const etatInitial: ContactState = { ok: false, message: "" };

const champ =
  "w-full rounded-xl bg-white/5 px-4 py-3 text-white outline-none ring-1 ring-white/10 placeholder:text-white/40 focus:ring-violet-400";

export default function ContactForm() {
  const [etat, action, enCours] = useActionState(envoyerContact, etatInitial);

  return (
    <form action={action} className="glass space-y-4 rounded-3xl p-8">
      <input name="nom" required placeholder="Votre nom" className={champ} />
      <input name="email" type="email" required placeholder="Votre email" className={champ} />
      <textarea name="message" required minLength={10} rows={5} placeholder="Votre message" className={champ} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      <button
        type="submit"
        disabled={enCours}
        className="rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:scale-105 disabled:opacity-60"
      >
        {enCours ? "Envoi…" : "Envoyer"}
      </button>
      {etat.message && (
        <p className={etat.ok ? "text-emerald-300" : "text-red-300"}>{etat.message}</p>
      )}
    </form>
  );
}