import { Link, useSearchParams } from "react-router-dom";
import { categories, categoryOrder, isCategory, posts } from "@/data/posts";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import { cn } from "@/lib/utils";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const AllPosts = () => {
  const [params] = useSearchParams();
  const topic = params.get("topic");
  const active = isCategory(topic ?? undefined) ? topic : null;
  const list = active ? posts.filter((p) => p.category === active) : posts;
  useDocumentTitle(active ? `All stories: ${categories[active as keyof typeof categories].name}` : "All stories");

  const chip = (on: boolean) =>
    cn(
      "inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors",
      on ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground",
    );

  return (
    <>
      <PageHeader title="All stories">
        <p>Everything I’ve written about life in Greece, newest first.</p>
      </PageHeader>
      <div className="site">
        <nav aria-label="Filter by topic" className="flex flex-wrap items-center gap-2 border-b border-border pb-6">
          <Link to="/posts" className={chip(!active)} aria-current={!active ? "page" : undefined}>
            All
          </Link>
          {categoryOrder.map((c) => (
            <Link key={c} to={`/posts?topic=${c}`} className={chip(active === c)} aria-current={active === c ? "page" : undefined}>
              {categories[c].name}
            </Link>
          ))}
          <p className="ml-auto text-sm text-muted-foreground" aria-live="polite">
            {list.length} {list.length === 1 ? "story" : "stories"}
          </p>
        </nav>
        <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <PostCard key={p.slug} post={p} headingLevel="h2" eager={i < 3} />
          ))}
        </div>
      </div>
    </>
  );
};

export default AllPosts;
