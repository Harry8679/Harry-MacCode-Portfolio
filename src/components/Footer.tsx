import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-white/45">
      © {new Date().getFullYear()} {profile.nomComplet} · {profile.pseudoAuteur}
    </footer>
  );
}
