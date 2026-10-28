import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Markdown } from "@/components/ui/Markdown";
import { formatPostDate, getPost, posts } from "@/lib/blog";
import { JsonLd, pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Every article is prerendered via generateStaticParams; unknown slugs are turned
// into real 404s by src/proxy.ts.
export const instant = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const meta = pageMetadata({ title: post.title, description: post.excerpt, path: `/post/${post.slug}` });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.coverAlt }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: `${site.url}${post.cover.src}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/post/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <article>
        <header className="container-page grid gap-6 pb-8 pt-10 md:pt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="t-h2 fade-up lg:col-span-9">{post.title}</h1>
          <p className="fade-up text-sm text-ink-soft lg:col-span-3 lg:text-right">
            {post.category}
            <br />
            <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readMinutes} min read
          </p>
        </header>

        <div className="container-page">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[21/8]">
            <Image
              src={post.cover}
              alt={post.coverAlt}
              fill
              preload
              sizes="(min-width: 1680px) 1600px, 100vw"
              placeholder="blur"
              className="object-cover object-[50%_40%]"
            />
          </div>
        </div>

        <div className="container-page grid gap-8 py-10 md:py-14 lg:grid-cols-12 lg:gap-8">
          <p className="t-lead border-t border-ink pt-4 lg:col-span-4">{post.excerpt}</p>
          <div className="prose-article lg:col-span-8 lg:col-start-5">
            <Markdown source={post.body} />
          </div>
        </div>
      </article>

      <nav aria-label="More articles" className="border-t border-line">
        <div className="container-page grid gap-6 py-10 lg:grid-cols-12 lg:gap-8">
          <h2 className="t-h3 lg:col-span-4">More from the blog</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/post/${p.slug}`} className="group block">
                  <span className="block font-medium leading-snug transition-colors group-hover:text-teal-deep">
                    {p.title}
                  </span>
                  <span className="mt-2 block text-sm text-ink-soft">
                    {formatPostDate(p.date)} · {p.readMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
