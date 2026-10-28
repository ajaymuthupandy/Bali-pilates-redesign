import { Markdown, headings } from "@/components/ui/Markdown";
import { pageMetadata } from "@/lib/metadata";
import { privacyPolicy, privacyUpdated } from "@/lib/privacy";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How PT Vaughan Smith Investments, trading as Bali Pilates Plus, collects, uses and protects personal information.",
  path: "/privacypolicy",
});

export default function PrivacyPage() {
  const toc = headings(privacyPolicy);
  return (
    <>
      <header className="container-page grid gap-4 pb-8 pt-10 md:pt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h1 className="t-h2 fade-up lg:col-span-8">Privacy policy</h1>
        <p className="text-sm text-ink-soft lg:col-span-4 lg:text-right">Last updated: {privacyUpdated}</p>
      </header>
      <section className="border-t border-line pb-[var(--section-y)] pt-8 md:pt-10">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Policy sections" className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <h2 className="t-h3">Contents</h2>
              <ol className="mt-4 border-t border-line text-[0.95rem] sm:columns-2 lg:columns-1">
                {toc.map((item) => (
                  <li key={item.id} className="break-inside-avoid border-b border-line">
                    <a href={`#${item.id}`} className="block py-2 text-ink-soft transition-colors hover:text-teal-deep">
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="prose-article lg:col-span-8 [&>h2:first-child]:mt-0">
            <Markdown source={privacyPolicy} />
          </div>
        </div>
      </section>
    </>
  );
}
