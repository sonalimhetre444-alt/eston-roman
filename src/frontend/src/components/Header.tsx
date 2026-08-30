import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Spirits", to: "/spirits" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Find in Goa", to: "/find-in-goa" },
  { label: "News", to: "/news" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      data-ocid="header"
      className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          data-ocid="header.brand"
          className="font-display text-xl font-semibold tracking-[0.18em] text-foreground transition-smooth hover:text-primary"
        >
          ESTON&nbsp;ROMAN
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={`header.nav.${link.to === "/" ? "home" : link.to.slice(1)}`}
              className="text-sm font-medium tracking-wide text-muted-foreground transition-smooth hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          data-ocid="header.menu_button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {menuOpen && (
        <nav
          data-ocid="header.mobile_menu"
          aria-label="Mobile"
          className="border-t border-border/60 bg-card px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  data-ocid={`header.mobile_nav.${link.to === "/" ? "home" : link.to.slice(1)}`}
                  className={cn(
                    "block rounded-md px-3 py-2.5 text-sm font-medium tracking-wide text-muted-foreground transition-smooth hover:bg-accent/40 hover:text-primary",
                  )}
                  activeProps={{ className: "text-primary" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
