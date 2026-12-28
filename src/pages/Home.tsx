import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AUTHOR, categories, categoryOrder, formatDate, posts, postsIn } from "@/data/posts";
import PostCard from "@/components/PostCard";
import Newsletter from "@/components/Newsletter";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const Home = () => {
  useDocumentTitle();
  const [featured, ...rest] = posts;
  const latest = rest.slice(0, 6);

  return (
    <>
      <h1 className="sr-only">Aegean Notes: stories about living in Greece</h1>

      {/* Featured story */}
      <section aria-labelledby="featured-title" className="site grid items-center gap-8 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-14">
        <Link to={`/posts/${featured.slug}`} tabIndex={-1} aria-hidden className="block overflow-hidden rounded-sm lg:col-span-7">
          <img
            src={featured.image}
            alt=""
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
          />
        </Link>
        <div className="lg:col-span-5">
          <p className="meta">
            Latest · {categories[featured.category].name} · <time dateTime={featured.date}>{formatDate(featured.date)}</time>
          </p>
          <h2 id="featured-title" className="mt-4 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em]">
            <Link to={`/posts/${featured.slug}`} className="decoration-[3px] underline-offset-[6px] hover:underline">
              {featured.title}
            </Link>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{featured.excerpt}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            By {AUTHOR} · {featured.readMinutes} min read
          </p>
          <Link to={`/posts/${featured.slug}`} className="btn-outline mt-8">
            Read the story <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Latest */}
      <section aria-labelledby="latest-title" className="site mt-24">
        <div className="flex items-end justify-between gap-4 border-b border-foreground pb-4">
          <h2 id="latest-title" className="section-title">Latest stories</h2>
          <Link to="/posts" className="link text-sm font-medium">
            All {posts.length} stories
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      {/* Topics */}
      <section aria-labelledby="topics-title" className="site mt-24">
        <h2 id="topics-title" className="section-title border-b border-foreground pb-4">Browse by topic</h2>
        <ul className="grid sm:grid-cols-2">
          {categoryOrder.map((c) => {
            const list = postsIn(c);
            return (
              <li key={c} className="border-b border-border sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:pr-8 sm:[&:nth-child(even)]:pl-8">
                <Link to={`/topics/${c}`} className="group flex items-center gap-5 py-6">
                  <img src={list[0].image} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-sm object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-xl font-bold tracking-[-0.01em] underline-offset-4 group-hover:underline">
                        {categories[c].name}
                      </span>
                      <span className="meta shrink-0">{list.length} stories</span>
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">
                      {categories[c].description}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="site mt-24">
        <div className="rounded-sm bg-muted px-6 py-12 md:px-12">
          <Newsletter />
        </div>
      </section>
    </>
  );
};

export default Home;
