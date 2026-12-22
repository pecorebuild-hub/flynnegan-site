import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const MUSIC_HOST_PREFIX = "falseequivalence.";
const MUSIC_SITE_URL =
  process.env.NEXT_PUBLIC_MUSIC_SITE_URL?.replace(/\/$/, "") ||
  "https://falseequivalence.gayart.studio";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host") || "";
  const isMusicHost = host.startsWith(MUSIC_HOST_PREFIX);

  if (isMusicHost) {
    // Admin lives on the main domain only.
    if (pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    // /music/* is the internal prefix — never expose it in the URL.
    if (pathname === "/music" || pathname.startsWith("/music/")) {
      return NextResponse.redirect(
        new URL(pathname.replace(/^\/music/, "") || "/", request.url),
      );
    }
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/music" : `/music${pathname}`;
    return NextResponse.rewrite(url);
  }

  // On the main domain, /music/* belongs to the subdomain.
  if (pathname === "/music" || pathname.startsWith("/music/")) {
    const subPath = pathname.replace(/^\/music/, "") || "/";
    return NextResponse.redirect(`${MUSIC_SITE_URL}${subPath}`, 301);
  }

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const token = request.cookies.get("flynn_admin_session");
    if (!token) {
      const login = new URL("/admin/login", request.url);
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/music/:path*",
    "/((?!api|_next/static|_next/image|_next/data|favicon.ico|.*\\..*).*)",
  ],
};
