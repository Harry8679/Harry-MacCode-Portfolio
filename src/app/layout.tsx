import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.prenom} — ${profile.titre}`,
    template: `%s · ${profile.prenom}`,
  },
  description: profile.accroche,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen overflow-x-hidden font-sans antialiased">
        <div className="blob -left-40 top-0 h-[480px] w-[480px] bg-violet-600" />
        <div className="blob right-0 top-1/3 h-[420px] w-[420px] bg-cyan-500" style={{ animationDelay: "-5s" }} />
        <div className="blob bottom-0 left-1/3 h-[380px] w-[380px] bg-amber-500" style={{ animationDelay: "-9s" }} />
        <Header />
        <main className="mx-auto max-w-6xl px-6 pb-24 pt-32">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
