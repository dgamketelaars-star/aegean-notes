import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { categories, categoryOrder, SITE_NAME } from "@/data/posts";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";

const nav = [
  { to: "/posts", label: "All stories" },
  ...categoryOrder.map((c) => ({ to: `/topics/${c}`, label: categories[c].name })),
];

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative py-2 text-sm font-medium transition-colors hover:text-foreground",
    isActive
      ? "text-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-foreground"
      : "text-muted-foreground",
  );

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="site flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link to="/" className="py-2 text-xl font-bold tracking-[-0.03em]">
          {SITE_NAME}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className={navClass}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            to="/search"
            className="grid h-11 w-11 place-items-center rounded-sm transition-colors hover:bg-muted"
            aria-label="Search stories"
          >
            <Search className="h-5 w-5" />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="border-t border-border lg:hidden">
        <ul className="site py-2">
          {nav.map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end
                className={({ isActive }) =>
                  cn(
                    "flex min-h-12 items-center border-b border-border text-base",
                    isActive ? "font-semibold" : "text-muted-foreground",
                  )
                }
              >
                {n.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/about" className="flex min-h-12 items-center text-base text-muted-foreground">
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
