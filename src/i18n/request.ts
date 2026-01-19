import { getRequestConfig } from "next-intl/server";
import { headers } from "next/headers";
import { defaultLocale, locales, type Locale } from "../config";

export default getRequestConfig(async () => {
  const headerList = await headers();
  const locale = headerList.get("X-NEXT-INTL-LOCALE") ?? defaultLocale;

  // 验证请求的语言环境是否受支持
  if (!locales.includes(locale as Locale)) {
    return {
      messages: {},
      locale,
    };
  }

  return {
    messages: (await import(`../messages/${locale}.json`)).default,
    locale,
    timeZone: "Asia/Shanghai",
  };
});
