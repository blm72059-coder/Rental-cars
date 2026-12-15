import { NextResponse, type NextRequest } from "next/server";

// English lives at "/" (served internally from /en), French at "/fr".
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/fr" || pathname.startsWith("/fr/")) return NextResponse.next();
  // Social images are served from /en/opengraph-image directly.
  if (pathname.startsWith("/en/") && pathname.includes("opengraph-image")) return NextResponse.next();

  // Old or typed "/en/..." links: redirect to the clean English URL.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    url.search = search;
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API, Next internals and any file with an extension (images, robots.txt, sitemap.xml...)
  matcher: ["/((?!api|_next|.*\\.[\\w]+$).*)"],
};
