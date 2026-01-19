"use client";

import { useLocale } from "next-intl";
import { localeNames, locales } from "@/config";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className="flex gap-4">
      {locales.map((l) => {
        const isActive = locale === l;
        return (
          <Link
            key={l}
            href={`/${l}${pathname.replace(/^\/[^\/]+/, "")}`}
            className={`${
              isActive
                ? "font-bold text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {localeNames[l]}
          </Link>
        );
      })}
    </div>
  );
}
