import Image from "next/image";
import Link from "next/link";
import { img } from "@/assets/images";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { formatPostDate, posts } from "@/lib/blog";
import { faqs, type Faq as FaqItem } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

function Item({ faq }: { faq: FaqItem }) {
  return (
    <div className="flex flex-col justify-center border-b border-line lg:flex-1">
      <details className="accordion group">
      <summary className="flex items-start justify-between gap-4 py-4 transition-colors hover:text-teal-deep">
        <h3 className="text-[1.05rem] font-medium leading-snug">{faq.q}</h3>
        <Plus aria-hidden strokeWidth={1.25} className="accordion-icon mt-0.5 size-5 shrink-0" />
      </summary>
        <p className="pb-5 pr-8 text-ink-soft">{faq.a}</p>
      </details>
    </div>
  );
}

export function Faq() {
  const half = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, half), faqs.slice(half)];
  const articles = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section id="faq" aria-labelledby="faq-title" className="frame frame-y flex flex-col border-t border-line">
      <div className="container-page grid w-full gap-10 lg:flex-1 lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-8">
        <div className="flex flex-col lg:col-span-4 lg:min-h-0">
          <h2 id="faq-title" data-fx="title" className="t-h2">
            FAQ
          </h2>
          <p className="mt-4 max-w-xs text-ink-soft">Anything else? We’re happy to help on WhatsApp.</p>
          <ButtonLink href={whatsappLink("Hi Bali Pilates Plus, I have a question.")} variant="outline" className="mt-5 self-start">
            Ask a question
          </ButtonLink>
          <div data-fx="unveil" className="relative mt-6 hidden self-stretch overflow-hidden lg:block lg:min-h-[8rem] lg:flex-1">
            <Image
              src={img.teacherTrainingVianca}
              alt="A Bali Pilates Plus teacher smiling in the studio"
              fill
              sizes="30vw"
              placeholder="blur"
              className="object-cover object-[50%_25%]"
            />
          </div>
        </div>
        <div className="grid gap-x-8 md:grid-cols-2 lg:col-span-8">
          {columns.map((column, i) => (
            <div key={i} className={`flex flex-col ${i === 0 ? "border-t border-line" : "border-line md:border-t"}`}>
              {column.map((faq) => (
                <Item key={faq.q} faq={faq} />
              ))}
            </div>
          ))}
        </div>

        <div id="journal" className="grid gap-6 border-t border-line pt-8 lg:col-span-12 lg:grid-cols-12 lg:gap-8 lg:pt-6">
          <h2 className="t-h3 lg:col-span-4">From the blog</h2>
          <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-8 lg:gap-8">
            {articles.map((post) => (
              <li key={post.slug}>
                <Link href={`/post/${post.slug}`} className="group block">
                  <span className="block font-medium leading-snug transition-colors group-hover:text-teal-deep">
                    {post.title}
                  </span>
                  <span className="mt-2 block text-sm text-ink-soft">
                    {formatPostDate(post.date)} · {post.readMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
