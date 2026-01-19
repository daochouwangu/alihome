"use client";
import React from "react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import StoreGallery from "@/components/StoreGallery";

export default function Home() {
  const t = useTranslations("Index");

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Language Switcher */}
      <div className="absolute top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-purple-200/60 via-white to-pink-100/60 dark:from-purple-900/40 dark:via-gray-900 dark:to-pink-900/30" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
            {t("title")}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-4">
            {t("description")}
          </p>
          <p className="text-lg md:text-xl text-purple-600 dark:text-purple-400 mb-8">
            {t("slogan")}
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800 dark:text-white">
          {t("about.title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-purple-600">
              {t("about.subtitle")}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {t("about.description")}
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm">
                <h4 className="text-purple-600 font-semibold mb-2">
                  {t("features.products.title")}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {t("features.products.description")}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm">
                <h4 className="text-purple-600 font-semibold mb-2">
                  {t("features.price.title")}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {t("features.price.description")}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm">
                <h4 className="text-purple-600 font-semibold mb-2">
                  {t("features.quality.title")}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {t("features.quality.description")}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm">
                <h4 className="text-purple-600 font-semibold mb-2">
                  {t("features.service.title")}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {t("features.service.description")}
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <p className="text-gray-500 dark:text-gray-400">
                {t("about.imageplaceholder", {
                  defaultValue: "店铺照片展示位置",
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 店铺图片展示区 */}
      <StoreGallery />

      {/* Contact Section */}
      <section className="bg-purple-50 dark:bg-gray-800 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
            {t("contact.title")}
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <div className="flex items-center justify-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="text-gray-600 dark:text-gray-300">
                {t("contact.phone")}
              </span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-gray-600 dark:text-gray-300">
                {t("contact.address")}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
