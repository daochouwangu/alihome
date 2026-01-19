import Image from "next/image";
import { useTranslations } from "next-intl";

// 由于 Next.js 运行时无法读取 public 目录内容，这里手动维护图片列表
const storeImages = [
  "2.jpeg",
  "3.jpeg",
  "4.jpeg",
  "5.jpeg",
  "6.jpeg",
  "7.jpeg",
  "8.jpeg",
  "9.jpeg",
  "10.jpeg",
  "11.jpeg",
  "12.jpeg",
  "13.jpeg",
  "14.jpeg",
  "15.jpeg",
  "16.jpeg",
  "17.jpeg",
  "18.jpeg",
  "19.jpeg",
  "20.jpeg",
  "21.jpeg",
  "22.jpeg",
  "23.jpeg",
  "24.jpeg",
  "25.jpeg",
  "26.jpeg",
];

function getFileNameWithoutExt(filename: string) {
  return filename.replace(/\.[^/.]+$/, "");
}

export default function StoreGallery() {
  const t = useTranslations("Index");
  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold mb-4">{t("storeGallery")}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {storeImages.map((img) => (
          <div key={img} className="flex flex-col items-center">
            <Image
              src={`/images/store/${img}`}
              alt={img}
              width={300}
              height={200}
              className="rounded shadow-md object-cover w-full h-[200px]"
            />
            <span className="mt-2 text-sm text-gray-700">
              {getFileNameWithoutExt(img)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
