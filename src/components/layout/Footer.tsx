import Link from "next/link";
import { BrandLogo, Container } from "@/components/ui";
import { FOOTER_COMPANY_LINKS, FOOTER_SHOP_LINKS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-ivory/10 bg-footer py-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <BrandLogo />
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-ivory-muted">
              {SITE_CONFIG.positioning} for men and women — comfortable daily
              wear crafted with transparent INR pricing.
            </p>
          </div>

          <nav aria-label="Shop navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Shop
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-ivory-secondary">
              {FOOTER_SHOP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Store information">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Store
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-ivory-secondary">
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory-muted">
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
