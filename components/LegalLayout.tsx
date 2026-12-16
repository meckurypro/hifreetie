import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/config";

export function LegalLayout({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} intro={intro} />
      <div className="container-page py-14 sm:py-20">
        <p className="mb-8 text-sm text-charcoal/85">Last updated {siteConfig.lastUpdated}</p>
        <div className="prose-legal">{children}</div>
      </div>
    </>
  );
}
