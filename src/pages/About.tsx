import { Link } from "react-router-dom";
import santorini from "@/assets/santorini-oia.jpg";
import { categories, categoryOrder, postsIn, SITE_NAME } from "@/data/posts";
import PageHeader from "@/components/PageHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const About = () => {
  useDocumentTitle("About");
  return (
    <>
      <PageHeader title="Hello, I’m Elena." />
      <div className="site grid gap-12 lg:grid-cols-12">
        <img
          src={santorini}
          alt="The Santorini caldera at golden hour, seen from Oia"
          className="aspect-[4/5] w-full rounded-sm object-cover lg:col-span-5"
        />
        <div className="space-y-5 text-lg leading-relaxed lg:col-span-6 lg:col-start-7">
          <p>
            A few years ago I came to Greece for a two-week holiday and never really left. {SITE_NAME} is where I write
            about what that life is like: the islands, the food, the customs I’m still learning and the paperwork nobody
            warns you about.
          </p>
          <p className="text-muted-foreground">
            I write for people who are planning a trip, dreaming about a move, or already here and figuring it out. Every
            story is personal, and I try to keep the practical ones honest about what’s hard as well as what’s wonderful.
          </p>
          <h2 className="pt-6 text-2xl font-bold tracking-[-0.02em]">What I write about</h2>
          <ul className="border-t border-border">
            {categoryOrder.map((c) => (
              <li key={c} className="border-b border-border">
                <Link to={`/topics/${c}`} className="group flex items-baseline justify-between gap-4 py-4">
                  <span>
                    <span className="font-bold underline-offset-4 group-hover:underline">{categories[c].name}</span>
                    <span className="mt-1 block text-base text-muted-foreground">{categories[c].description}</span>
                  </span>
                  <span className="meta shrink-0">{postsIn(c).length} stories</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="pt-4 text-base">
            Have a question or a tip? <Link to="/contact" className="link font-medium">Get in touch</Link>.
          </p>
          <p className="rounded-sm bg-muted p-4 text-sm text-muted-foreground">
            {SITE_NAME} is a portfolio project. Elena and her stories are fictional, written to show how a personal blog
            can be designed and built.
          </p>
        </div>
      </div>
    </>
  );
};

export default About;
