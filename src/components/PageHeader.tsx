import type { ReactNode } from "react";

const PageHeader = ({ title, children }: { title: string; children?: ReactNode }) => (
  <header className="site pb-10 pt-14 md:pb-14 md:pt-20">
    <h1 className="page-title max-w-[18ch]">{title}</h1>
    {children && <div className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">{children}</div>}
  </header>
);

export default PageHeader;
