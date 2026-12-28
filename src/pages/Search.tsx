import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search as SearchIcon, X } from "lucide-react";
import { categories, categoryOrder, posts } from "@/data/posts";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const normalise = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/<[^>]+>/g, " ");

const Search = () => {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  useDocumentTitle(q ? `Search: ${q}` : "Search");

  const results = useMemo(() => {
    const terms = normalise(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return posts
      .map((p) => {
        const title = normalise(p.title);
        const rest = normalise(`${p.excerpt} ${categories[p.category].name} ${p.body}`);
        if (!terms.every((t) => title.includes(t) || rest.includes(t))) return null;
        return { p, score: terms.filter((t) => title.includes(t)).length };
      })
      .filter((r): r is { p: (typeof posts)[number]; score: number } => !!r)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.p);
  }, [q]);

  return (
    <>
      <PageHeader title="Search" />
      <div className="site">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative max-w-2xl">
          <label htmlFor="q" className="sr-only">Search stories</label>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="q"
            type="search"
            autoFocus
            value={q}
            onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
            placeholder="Try ‘ferry’, ‘coffee’ or ‘Athens’"
            className="field py-4 pl-12 pr-12 text-lg [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button
              type="button"
              onClick={() => setParams({}, { replace: true })}
              className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </form>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {q ? `${results.length} ${results.length === 1 ? "story" : "stories"} for “${q}”` : `Search all ${posts.length} stories.`}
        </p>

        {q && results.length === 0 && (
          <div className="mt-10 max-w-xl">
            <p className="text-lg font-bold">Nothing found for “{q}”.</p>
            <p className="mt-2 text-muted-foreground">Check the spelling, try a shorter word, or browse a topic instead:</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {categoryOrder.map((c) => (
                <li key={c}>
                  <Link to={`/topics/${c}`} className="link inline-block py-2.5 font-medium">{categories[c].name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <PostCard key={p.slug} post={p} headingLevel="h2" />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Search;
