import { Link } from "react-router-dom";
import { categories, categoryOrder } from "@/data/posts";
import PageHeader from "@/components/PageHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const NotFound = () => {
  useDocumentTitle("Page not found");
  return (
    <>
      <PageHeader title="This page has sailed.">
        <p>The link may be old, or the address may have a typo. Here are a few good places to go instead.</p>
      </PageHeader>
      <div className="site">
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="btn-solid">Go to the homepage</Link>
          <Link to="/search" className="btn-outline">Search stories</Link>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-6">
          {categoryOrder.map((c) => (
            <li key={c}>
              <Link to={`/topics/${c}`} className="link inline-block py-2 text-lg font-bold">{categories[c].name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default NotFound;
