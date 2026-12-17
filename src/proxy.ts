import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, isLocale } from "@/i18n/config";

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";

  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  const acceptLanguage = (
    request.headers.get("accept-language") ?? ""
  ).toLowerCase();

  const locale = isLocale(cookieLocale ?? "")
    ? cookieLocale
    : acceptLanguage.startsWith("en") || /(^|,)\s*en\b/.test(acceptLanguage)
      ? "en"
      : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|images|.*\\..*).*)"],
};
