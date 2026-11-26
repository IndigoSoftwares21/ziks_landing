import type { ReactNode } from "react";

import Link from "next/link";

import ZiksLogo from "@/app/Home/components/shared/ZiksLogo";
import { COMPANY_NAME } from "@/config/seo";

const FOOTER_LINKS = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Account Deletion", href: "/delete-terms" },
  { label: "Support", href: "/support" },
];

/**
 * Header and footer for the plain, static pages (Terms, Privacy, Account
 * Deletion, Support): no loading screen, smooth scroll or animation.
 */
const PageShell = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-ziks-background text-ziks-text">
    <header className="bg-[#4A1220]">
      <div className="mx-auto flex h-22 max-w-215 items-center justify-between px-5">
        <Link aria-label="Ziks home" href="/">
          <ZiksLogo preload size={32} />
        </Link>
        <Link
          className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ziks-primary transition hover:bg-ziks-pink-light"
          href="/"
        >
          Back to home
        </Link>
      </div>
    </header>

    <main className="mx-auto max-w-215 px-5 pb-24 pt-16 md:pt-20">
      {children}
    </main>

    <footer className="bg-[#4A1220] text-xs text-white/80">
      <div className="mx-auto flex max-w-215 flex-col gap-3 px-5 py-8 md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} {COMPANY_NAME}
        </span>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              className="transition hover:text-white"
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
          <Link className="transition hover:text-white" href="/">
            ziks.app
          </Link>
        </nav>
      </div>
    </footer>
  </div>
);

export default PageShell;
