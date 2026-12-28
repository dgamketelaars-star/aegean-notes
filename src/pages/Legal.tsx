import type { ReactNode } from "react";
import PageHeader from "@/components/PageHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const Legal = ({ title, updated, children }: { title: string; updated: string; children: ReactNode }) => {
  useDocumentTitle(title);
  return (
    <>
      <PageHeader title={title}>
        <p className="text-base">Last updated {updated}</p>
      </PageHeader>
      <div className="site">
        <div className="article-body max-w-[68ch] border-t border-border pt-4">{children}</div>
      </div>
    </>
  );
};

export default Legal;
