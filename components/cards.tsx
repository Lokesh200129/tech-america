import Image from "next/image";
import CreationDate from "./Date";

export function CardSmall({ article }: { article: TArticle }) {
  return (
    <a
      href={`/${article.title.replace(/[^A-Za-z0-9]+/g, "-")}`}
      className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group"
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0 w-40 h-32 overflow-hidden rounded-md">
        <Image
          src={`/articles/${article.imgUrl}`}
          alt={article.title}
          width={400}
          height={300}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
        />
        <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
          {article.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 pr-2">
        <h2 className="text-base lg:text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {article.title}
        </h2>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {article.contents[0]}
        </p>

        {/* Meta info */}
        <div className="mt-2 text-xs text-gray-500 flex items-center gap-2">
          <span>{article.readTime}</span>
          <span>•</span>
          <CreationDate articleNumber={article.articleNumber} />
        </div>
      </div>
    </a>
  );
}

export default function CardBig({
  article,

}: {
  article: TArticle;
}) {
  return (
    <a
      href={`/${article.title.replace(/[^A-Za-z0-9]+/g, "-")}`}
      className={` group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 grid grid-cols-[1fr]  lg:grid-cols-2`}
    >
      <div className="relative w-full h-64 lg:h-96 overflow-hidden">
        <Image
          src={"/articles/" + article.imgUrl}
          alt={article.title}
          width={1000}
          height={1000}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

       
      </div>

      <div className="p-5 bg-white ">
        <h2 className="text-lg lg:text-2xl font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {article.title}
        </h2>
        <p className="text-gray-600 text-sm lg:text-base mt-2 line-clamp-3">
          {article.contents[0]}
        </p>
         {/* Category + Meta */}
        <div className=" flex flex-wrap gap-2 mt-4">
          <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {article.category}
          </span>
          <span className="bg-gray-900/80 text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
            <span>{article.readTime}</span>
            <span>|</span>
            <CreationDate articleNumber={article.articleNumber} />
          </span>
        </div>
      </div>
    </a>
  );
}
