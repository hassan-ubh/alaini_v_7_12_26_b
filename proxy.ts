import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, locales } from "@/lib/i18n";

function preferredLocale(request: NextRequest) {
  const savedLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (savedLocale && isLocale(savedLocale)) return savedLocale;

  const acceptedLanguages = request.headers
    .get("accept-language")
    ?.split(",")
    .map((value) => value.trim().split(";")[0].toLowerCase());

  const matchingLocale = acceptedLanguages?.find((language) =>
    locales.some((locale) => language === locale || language.startsWith(`${locale}-`)),
  );

  return matchingLocale?.startsWith("ar") ? "ar" : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/admin-login";

  if (isAdminRoute) {
    return NextResponse.next();
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (pathnameHasLocale) {
    const locale = pathname.split("/")[1];
    const response = NextResponse.next();
    if (isLocale(locale) && request.cookies.get("NEXT_LOCALE")?.value !== locale) {
      response.cookies.set("NEXT_LOCALE", locale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  const locale = preferredLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|templates|favicon.ico|robots.txt|sitemap.xml).*)"],
};
