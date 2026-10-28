import { NextResponse, type NextRequest } from "next/server";
import { postSlugs } from "@/lib/post-slugs";

const known = new Set<string>(postSlugs);

// Article pages are partially prerendered, so an unknown slug would otherwise stream the
// not-found UI with a 200 status. Route it to a missing path to get a real 404.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.replace(/^\/post\//, "").replace(/\/$/, "");
  if (!known.has(slug)) {
    return NextResponse.rewrite(new URL("/post-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/post/:slug*",
};
