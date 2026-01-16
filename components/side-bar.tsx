import { getRandomArticles } from "@/helper/randomArticles";
import allArticles from "@/constants/all";
import Image from "next/image";
import { BiTrendingUp } from "react-icons/bi";
import RevContentAd from "./ads/revcontent";

const articles = getRandomArticles(allArticles, 3);
export default function SideBar() {
  return (
    <div className=" flex-col gap-4 mt-4 hidden lg:flex sticky top-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Trending <BiTrendingUp className="inline size-8 text-red-500" />
      </h2>
      <aside className="space-y-6">
        <div id="taboola-right-rail-thumbnails"></div>
        <div className="OUTBRAIN outbrain-desktop" data-widget-id="SB_1"></div>
        <RevContentAd adType="right-rail" />
        <div id="sidebar-ad"></div>
      </aside>
      {articles.map((article) => (
        <SideBarCard key={article.title} article={article} />
      ))}
    </div>
  );
}

function SideBarCard({ article }: { article: TArticle }) {
  return (
    <a
      href={`/${article.title.replace(/[^A-Za-z0-9]+/g, "-")}`}
      className="group"
    >
      <div className="bg-white rounded-lg shadow-md overflow-hidden group-hover:shadow-xl transition-shadow duration-300">
        <div className="relative">
          <Image
            className="w-full h-[16rem] object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
            src={`/articles/` + article.imgUrl}
            alt="Card Image"
            width={1000}
            height={1000}
          />
        </div>
        <div className="p-4">
          <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-500">
            {article.title}
          </h2>
        </div>
      </div>
    </a>
  );
}
