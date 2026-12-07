import Link from "next/link";
import { profile } from "@/data/profile";

const liens = [
  { href: "/parcours", label: "Parcours" },
  { href: "/ingenieur", label: "Ingénieur" },
  { href: "/developpeur", label: "Développeur" },
  { href: "/formateur", label: "Formateur" },
  { href: "/auteur", label: "Auteur" },
  { href: "/entreprises", label: "Entreprises" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[min(96%,72rem)]">
      <nav className="glass flex items-center justify-between gap-4 rounded-2xl px-5 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="Logo" className="h-9 w-9" />
          <span className="font-display text-lg font-bold text-gradient">{profile.prenom}</span>
        </Link>
        <ul className="flex max-w-[60vw] gap-1 overflow-x-auto text-sm md:max-w-none">
          {liens.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="whitespace-nowrap rounded-lg px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}