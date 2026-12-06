import { profile } from "@/data/profile";

// Échappe les caractères spéciaux d'une valeur vCard (RFC 6350)
function esc(valeur: string): string {
  return valeur
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function buildVCard(): string {
  const lignes = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${esc(profile.nomComplet)}`,
    `TITLE:${esc(profile.titre)}`,
    `EMAIL;TYPE=INTERNET:${esc(profile.email)}`,
    `TEL;TYPE=CELL:${esc(profile.telephone)}`,
    `URL:${esc(profile.siteUrl)}`,
    `NOTE:${esc(profile.accroche)}`,
    "END:VCARD",
  ];
  return lignes.join("\r\n");
}
