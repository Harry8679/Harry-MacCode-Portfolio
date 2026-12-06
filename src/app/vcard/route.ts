import { buildVCard } from "@/lib/vcard";

export const dynamic = "force-static";

// Route /vcard : télécharge la carte de visite (scan du QR code -> contact enregistré)
export function GET() {
  return new Response(buildVCard(), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="contact.vcf"',
    },
  });
}
