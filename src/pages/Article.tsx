import { Link, useParams } from "react-router-dom";
import { AUTHOR, categories, formatDate, getPost, relatedTo } from "@/data/posts";
import PostCard from "@/components/PostCard";
import ReadingProgress from "@/components/ReadingProgress";
import TableOfContents from "@/components/TableOfContents";
import ShareButton from "@/components/ShareButton";
import Newsletter from "@/components/Newsletter";
import NotFound from "./NotFound";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const Article = () => {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  useDocumentTitle(post?.title);
  if (!post) return <NotFound />;

  const cat = categories[post.category];

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="site pt-10 md:pt-16">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link to="/posts" className="inline-block py-2 underline-offset-4 hover:text-foreground hover:underline">Stories</Link>
                <span aria-hidden className="ml-2">/</span>
              </li>
              <li>
                <Link to={`/topics/${post.category}`} className="inline-block py-2 underline-offset-4 hover:text-foreground hover:underline">{cat.name}</Link>
              </li>
            </ol>
          </nav>
          <h1 className="mt-5 max-w-[22ch] text-[clamp(2.25rem,5.5vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em]">
            {post.title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-foreground text-sm font-bold text-background" aria-hidden>
                {AUTHOR[0]}
              </span>
              <p className="text-sm leading-tight">
                <span className="font-medium">By {AUTHOR}</span>
                <br />
                <span className="text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
                </span>
              </p>
            </div>
            <ShareButton title={post.title} />
          </div>
        </header>

        <figure className="site mt-10">
          <img src={post.image} alt={post.imageAlt} className="aspect-[16/9] w-full rounded-sm object-cover" fetchPriority="high" />
        </figure>

        <div className="site mt-12 grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <TableOfContents headings={post.headings} />
            </div>
          </aside>
          <div className="article-body max-w-[68ch] lg:col-span-8 lg:col-start-5" dangerouslySetInnerHTML={{ __html: post.body }} />
        </div>
      </article>

      <aside aria-labelledby="related-title" className="site mt-24">
        <h2 id="related-title" className="section-title border-b border-foreground pb-4">Keep reading</h2>
        <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {relatedTo(post).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </aside>

      <section className="site mt-24">
        <div className="rounded-sm bg-muted px-6 py-12 md:px-12">
          <Newsletter />
        </div>
      </section>
    </>
  );
};

export default Article;
