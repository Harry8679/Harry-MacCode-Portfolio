"use server";

import { Resend } from "resend";

export type ContactState = { ok: boolean; message: string };

export async function envoyerContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const nom = String(formData.get("nom") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const piege = String(formData.get("website") ?? ""); // champ caché anti-spam : un robot le remplit

  if (piege) return { ok: true, message: "Message envoyé, merci !" };
  if (!nom || !email.includes("@") || message.length < 10) {
    return { ok: false, message: "Merci de remplir tous les champs correctement." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return { ok: false, message: "Envoi non configuré. Contacte-moi directement par email." };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Contact depuis le portfolio : ${nom}`,
    text: `Nom : ${nom}\nEmail : ${email}\n\n${message}`,
  });

  if (error) return { ok: false, message: "Envoi impossible pour le moment, réessaie plus tard." };
  return { ok: true, message: "Message envoyé, merci !" };
}