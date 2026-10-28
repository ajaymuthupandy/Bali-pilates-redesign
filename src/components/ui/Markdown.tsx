import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { img, type ImageKey } from "@/assets/images";

// A deliberately small markdown subset for the studio's articles and policy text:
// ## / ### headings, - lists, > quotes, ![alt](imageKey), **bold** and [links](href).

type Block =
  | { type: "h2" | "h3" | "p" | "quote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "img"; alt: string; key: ImageKey };

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Level-two headings, for building a table of contents. */
export function headings(source: string) {
  return [...source.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1] }));
}

function parse(source: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of source.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim());
    const first = lines[0];
    if (first.startsWith("### ")) blocks.push({ type: "h3", text: first.slice(4) });
    else if (first.startsWith("## ")) blocks.push({ type: "h2", text: first.slice(3) });
    else if (first.startsWith("> ")) blocks.push({ type: "quote", text: lines.map((l) => l.replace(/^>\s?/, "")).join(" ") });
    else if (first.startsWith("- ")) blocks.push({ type: "ul", items: lines.map((l) => l.replace(/^-\s/, "")) });
    else {
      const image = first.match(/^!\[(.*)\]\((\w+)\)$/);
      if (image && image[2] in img) blocks.push({ type: "img", alt: image[1], key: image[2] as ImageKey });
      else blocks.push({ type: "p", text: lines.join(" ") });
    }
  }
  return blocks;
}

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*(.+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = part.match(/^\[(.+)\]\((.+)\)$/);
        if (link) {
          const [, label, href] = link;
          if (href.startsWith("/")) {
            return (
              <Link key={i} href={href}>
                {label}
              </Link>
            );
          }
          const external = href.startsWith("http");
          return (
            <a key={i} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Markdown({ source }: { source: string }) {
  return (
    <>
      {parse(source).map((block, i) => {
        switch (block.type) {
          case "h2":
            return <h2 key={i} id={slugify(block.text)}><Inline text={block.text} /></h2>;
          case "h3":
            return <h3 key={i}><Inline text={block.text} /></h3>;
          case "quote":
            return <blockquote key={i}><Inline text={block.text} /></blockquote>;
          case "ul":
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}><Inline text={item} /></li>
                ))}
              </ul>
            );
          case "img":
            return (
              <figure key={i} className="my-10!">
                <Image
                  src={img[block.key]}
                  alt={block.alt}
                  sizes="(min-width: 768px) 44rem, 100vw"
                  placeholder="blur"
                  className="h-auto w-full"
                />
              </figure>
            );
          default:
            return <p key={i}><Inline text={block.text} /></p>;
        }
      })}
    </>
  );
}
