import { Link } from "react-router-dom";
import { categories, formatDate, type Post } from "@/data/posts";
import { cn } from "@/lib/utils";

interface Props {
  post: Post;
  variant?: "default" | "compact";
  headingLevel?: "h2" | "h3";
  eager?: boolean;
}

/** Whole card is clickable via a stretched title link; only one link per card. */
const PostCard = ({ post, variant = "default", headingLevel: H = "h3", eager }: Props) => {
  const compact = variant === "compact";
  return (
    <article className={cn("group relative", compact ? "flex gap-4" : "flex flex-col")}>
      <div className={cn("overflow-hidden rounded-sm bg-muted", compact ? "h-20 w-20 shrink-0" : "aspect-[3/2]")}>
        <img
          src={post.image}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className={compact ? "min-w-0" : "mt-4"}>
        <p className="meta">
          {categories[post.category].name}
          <span aria-hidden> · </span>
          <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
        </p>
        <H className={cn("mt-2 font-bold leading-snug tracking-[-0.01em]", compact ? "text-base" : "text-xl")}>
          <Link
            to={`/posts/${post.slug}`}
            className="decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {post.title}
          </Link>
        </H>
        {!compact && <p className="mt-2 leading-relaxed text-muted-foreground">{post.excerpt}</p>}
      </div>
    </article>
  );
};

export default PostCard;
