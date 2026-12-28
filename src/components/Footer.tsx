import { Link } from "react-router-dom";
import { categories, categoryOrder, SITE_NAME } from "@/data/posts";

const Footer = () => (
  <footer className="mt-24 border-t border-border bg-muted">
    <div className="site grid gap-10 py-14 md:grid-cols-12">
      <div className="md:col-span-5">
        <p className="text-xl font-bold tracking-[-0.03em]">{SITE_NAME}</p>
        <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
          A personal blog about living in Greece: island life, culture, food and the practical side of a Greek life.
        </p>
      </div>
      <nav aria-label="Topics" className="md:col-span-3 md:col-start-7">
        <h2 className="meta">Topics</h2>
        <ul className="mt-3 text-sm">
          {categoryOrder.map((c) => (
            <li key={c}>
              <Link to={`/topics/${c}`} className="inline-block py-2.5 hover:underline hover:underline-offset-4">
                {categories[c].name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="About this site" className="md:col-span-3">
        <h2 className="meta">The blog</h2>
        <ul className="mt-3 text-sm">
          {[
            ["/about", "About"],
            ["/contact", "Contact"],
            ["/privacy", "Privacy"],
            ["/terms", "Terms"],
          ].map(([to, label]) => (
            <li key={to}>
              <Link to={to} className="inline-block py-2.5 hover:underline hover:underline-offset-4">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <div className="site flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground md:flex-row md:justify-between">
      <p>© {new Date().getFullYear()} {SITE_NAME}</p>
      <p>Portfolio project · stories and author are fictional</p>
    </div>
  </footer>
);

export default Footer;
