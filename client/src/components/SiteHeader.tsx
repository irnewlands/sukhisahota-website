import { copy, isTagalog, localizedHref } from "@/lib/locale";
import { useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export const NAV_LINKS = [
  { label: copy("Home"), href: "/" },
  { label: copy("About"), href: "/about" },
  { label: copy("Election 2025"), href: "/election-2025" },
  { label: copy("BC Election 2026"), href: "/after-the-election" },
  { label: copy("Bill C-39"), href: "/bill-c-39" },
  { label: copy("Renewal"), href: "/renewal-report" },
  { label: copy("Issues"), href: "/issues" },
  { label: copy("Resources for Help"), href: "/resources-for-help" },
  { label: copy("Get Involved"), href: "/get-involved" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md shadow-sm">
      <div className="container flex items-center justify-between gap-2 min-h-16 py-2 max-sm:px-3">
        <a href={localizedHref("/")} className="group flex items-center gap-2 sm:gap-3 no-underline">
          <img src="/Forthepeople_-original.png" alt={copy("For the People")} className="h-6 w-auto shrink-0 sm:h-9" />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg text-charcoal group-hover:text-orange transition-colors leading-tight">
              {copy("Sukhi Sahota")}
            </span>
            <span className="text-xs font-semibold tracking-widest text-[#b84300] uppercase max-[399px]:hidden">
              {copy("Former Federal Candidate")}
            </span>
          </div>
        </a>

        <div className="flex shrink-0 items-center gap-2">
          <nav className={`hidden items-center gap-1 ${isTagalog ? "min-[1600px]:flex" : "min-[1440px]:flex"}`}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={localizedHref(l.href)} className="nav-link whitespace-nowrap px-2.5 py-2 text-sm font-medium rounded text-charcoal hover:text-orange">
                {l.label}
              </a>
            ))}
          </nav>

          <LanguageSwitcher />
          <button onClick={() => setOpen(!open)} aria-label={copy("Toggle menu")} aria-expanded={open} className={`p-2 text-charcoal ${isTagalog ? "min-[1600px]:hidden" : "min-[1440px]:hidden"}`}>
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className={`max-h-[calc(100dvh-4rem)] overflow-y-auto bg-cream border-t border-border ${isTagalog ? "min-[1600px]:hidden" : "min-[1440px]:hidden"}`}>
          <div className="container py-4">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={localizedHref(l.href)} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-charcoal border-b border-border">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

