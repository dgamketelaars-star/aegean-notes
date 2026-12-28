import { Link, useParams } from "react-router-dom";
import { categories, categoryOrder, isCategory, postsIn } from "@/data/posts";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import NotFound from "./NotFound";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const Category = () => {
  const { category } = useParams();
  const valid = isCategory(category);
  useDocumentTitle(valid ? categories[category].name : undefined);
  if (!valid) return <NotFound />;

  const list = postsIn(category);
  const others = categoryOrder.filter((c) => c !== category);

  return (
    <>
      <PageHeader title={categories[category].name}>
        <p>{categories[category].description}</p>
      </PageHeader>
      <div className="site">
        <div className="grid gap-x-8 gap-y-14 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <PostCard key={p.slug} post={p} headingLevel="h2" eager={i < 3} />
          ))}
        </div>
        <nav aria-label="Other topics" className="mt-20 border-t border-foreground pt-6">
          <h2 className="meta">More topics</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {others.map((c) => (
              <li key={c}>
                <Link to={`/topics/${c}`} className="link inline-block py-2 text-lg font-bold">
                  {categories[c].name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Category;
