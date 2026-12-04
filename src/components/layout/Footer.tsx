import Link from "next/link";
import { BrandLogo, Container } from "@/components/ui";
import { FOOTER_NAV_ITEMS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-ivory/10 bg-footer py-11">
      <Container className="flex flex-col gap-7 md:grid md:grid-cols-[1.2fr_auto] md:items-center">
        <div>
          <BrandLogo />
          <p className="mt-3 max-w-sm text-sm text-ivory-muted">
            Ethnic &amp; festive couture crafted for modern celebrations.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-ivory-secondary"
        >
          {FOOTER_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-gold-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory-muted md:col-span-2">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <a
            href="#main-content"
            className="font-medium text-gold transition-colors duration-200 hover:text-gold-light"
          >
            Back to top &uarr;
          </a>
        </div>
      </Container>
    </footer>
  );
}
