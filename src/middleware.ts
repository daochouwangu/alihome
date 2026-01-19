import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale, type Locale } from "./config";
import { NextRequest } from "next/server";

// 根据地理位置检测应该使用的语言
function detectLocaleByCountry(request: NextRequest): Locale {
  // 检查各种平台的地理位置 header
  // Vercel 使用 x-vercel-ip-country
  // Cloudflare 使用 cf-ipcountry
  const country = 
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("x-country-code") ||
    "";

  // 如果是蒙古国，返回蒙语
  if (country.toUpperCase() === "MN") {
    return "mn";
  }

  // 否则返回默认语言（中文）
  return defaultLocale;
}

export default async function middleware(request: NextRequest) {
  // 检查是否已经有语言 cookie 或 URL 中有语言前缀
  const pathname = request.nextUrl.pathname;
  const hasLocaleInPath = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  const localeCookie = request.cookies.get("NEXT_LOCALE");

  // 如果既没有 URL 前缀也没有 cookie，根据地理位置设置默认语言
  let effectiveDefaultLocale: Locale = defaultLocale;
  if (!hasLocaleInPath && !localeCookie) {
    effectiveDefaultLocale = detectLocaleByCountry(request);
  }

  // 创建 next-intl 中间件
  const handleI18nRouting = createMiddleware({
    locales: locales,
    defaultLocale: effectiveDefaultLocale,
    localePrefix: "always",
    localeDetection: true,
  });

  return handleI18nRouting(request);
}

// 配置路由匹配
export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
