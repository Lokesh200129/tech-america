import Image from "next/image";
import allArticles from "@/constants/all";
import Newsletter from "@/components/Newsletter";
import React from "react";
import Outbrain from "@/components/ads/outbrain";
import TaboolaAdLoader from "@/components/ads/taboola";
import CustomAdsLoader from "@/components/ads/custom-ads";
import { getRandomArticles } from "@/helper/randomArticles";
import CreationDate from "@/components/Date";
import SideBar from "@/components/side-bar";
import { CardSmall } from "@/components/cards";
import RevContentAd from "@/components/ads/revcontent";

const randomArticles = getRandomArticles(allArticles, 4);

const formatTitle = (title: string) => title.replace(/[^A-Za-z0-9]+/g, "-");

export function generateStaticParams(): { articleTitle: string }[] {
  return allArticles.map(({ title }) => ({
    articleTitle: formatTitle(title),
  }));
}

// Metadata generation function, synchronously
export async function generateMetadata({
  params,
}: {
  params: Promise<{ articleTitle: string }>;
}) {
  const { articleTitle } = await params;
  const article = allArticles.find(
    ({ title }) => formatTitle(title) === articleTitle
  );

  if (!article) {
    return {
      title: "Article Not Found",
      description: "No article found for the given title",
    };
  }

  const description = article.contents.at(-1) || "";

  return {
    title: article.title,
    description,
    openGraph: {
      url: `/${articleTitle}`,
      title: article.title,
      description,
      images: [`/article/${article.imgUrl}`],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: [`/article/${article.imgUrl}`],
    },
  };
}

const PostPage = async ({
  params,
}: {
  params: Promise<{ articleTitle: string }>;
}) => {
  const { articleTitle } = await params;
  const article = allArticles.find(
    ({ title }) => formatTitle(title) === articleTitle
  );

  if (!article) return <h1>Post not found</h1>;

  let headingCount = 0;

  return (
    <div className="grid grid-cols-1 gap-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_24rem]  gap-12 ">
        {/* Content */}
        <div className="flex flex-col gap-4 p-4">
          <div className="relative h-[24rem] lg:h-[36rem] w-full  overflow-hidden group rounded-3xl">
            <Image
              src={`/articles/${article.imgUrl}`}
              alt="Post Image"
              title="Post"
              width={1000}
              height={1000}
              className="h-full w-full object-cover object-center group-hover:scale-105 transition-all duration-500 ease-in-out "
            />
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-4xl">
              {article.title}
            </h1>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <span className="bg-blue-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                By {article.authorName}
              </span>
              <div className="space-x-2">
                <span className=" bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  {article.category}
                </span>
                <span className=" bg-gray-800 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  <span className="mr-2"> {article.readTime}</span>
                  {"| "}
                  <CreationDate articleNumber={article.articleNumber} />
                </span>
              </div>
            </div>
          </div>
          {article.contents.map((content, index) => {
            const isHeading = content.includes("***");
            if (isHeading) headingCount++;

            return (
              <React.Fragment key={index}>
                {/* Taboola Mid Article Ad */}
                {index === 2 && (
                  <aside className="w-full py-4">
                    <div id="taboola-mid-article-thumbnails"></div>
                  </aside>
                )}

                {/* Trending Articles */}
                {headingCount === 3 && isHeading && (
                  <div className=" rounded-2xl">
                    <div className="space-y-4">
                      {allArticles
                        .filter((post) => post.title !== article.title)
                        .slice(0, 4)
                        .map((item, idx) => (
                          <a
                            key={idx}
                            href={`/${item.title.replace(
                              /[^A-Za-z0-9]+/g,
                              "-"
                            )}`}
                            className="block rounded-lg bg-white p-4 hover:bg-gray-100 transition shadow-sm"
                          >
                            <p className="text-lg font-medium text-gray-800 hover:text-blue-600 transition">
                              {item.title}
                            </p>
                          </a>
                        ))}
                    </div>
                  </div>
                )}

                {/* Discover More Section */}
                {headingCount === 4 && isHeading && (
                  <div className=" rounded-xl bg-blue-50 mt-8">
                    <h3 className="text-xl font-semibold text-blue-900 mb-4">
                      💡 Discover More from {article.category}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {allArticles
                        .filter((post) => post.title !== article.title)
                        .slice(4, 8)
                        .map((item, index) => (
                          <a
                            key={index}
                            href={`/${item.title.replace(
                              /[^A-Za-z0-9]+/g,
                              "-"
                            )}`}
                            className="flex items-center gap-4 w-full hover:bg-blue-100transition rounded-lg p-2"
                          >
                            <Image
                              src={`/articles/${item.imgUrl}`}
                              alt={item.title}
                              width={1000}
                              height={1000}
                              className="rounded-md object-cover w-[100px] h-[80px] shrink-0"
                            />
                            <div className="text-left">
                              <p className="text-sm uppercase text-red-600 font-medium mb-1">
                                {item.category}
                              </p>
                              <p className="text-base text-gray-800 font-semibold">
                                {item.title}
                              </p>
                            </div>
                          </a>
                        ))}
                    </div>
                  </div>
                )}

                {/* Image or Text Rendering */}
                {content.includes(".jpg") ||
                  content.includes(".png") ||
                  content.includes(".webp") ? (
                  <Image
                    width={600}
                    height={400}
                    src={`/articles/${content}`}
                    alt="Image"
                    className="mt-4 w-full h-fit object-cover object-center rounded-lg"
                  />
                ) : isHeading ? (
                  <strong className="block font-bold text-2xl sm:text-3xl mt-8">
                    {content.replace(/\*\*\*/g, "")}
                  </strong>
                ) : (
                  <p className="text-[16px] lg:text-[20px]/[2]">{content}</p>
                )}
              </React.Fragment>
            );
          })}
          <aside className=" mt-30 ">
            <div
              className="OUTBRAIN outbrain-desktop"
              data-widget-id="AR_2"
            ></div>
            <div
              className="OUTBRAIN outbrain-mobile"
              data-widget-id="CRMB_2"
            ></div>
            <RevContentAd adType="in-article" />
            <div id="full-ad"></div>
          </aside>
          <Newsletter />
        </div>
        <SideBar />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-4 gap-4 mt-24">
        <h2 className="col-span-2 text-2xl font-bold">You May Also Like</h2>
        {randomArticles.map((post, index) => (
          <CardSmall key={index} article={post} />
        ))}
      </div>

      <aside className="max-w-7xl mt-30 mx-auto">
        <div id="below-ad"></div>
        <RevContentAd adType="in-article" />
        <div className="OUTBRAIN outbrain-desktop" data-widget-id="AR_1"></div>
        <div className="OUTBRAIN outbrain-mobile" data-widget-id="CRMB_1"></div>
      </aside>
      <aside className="max-w-7xl mx-auto py-4">
        <div id="taboola-below-article-thumbnails"></div>
      </aside>
      <TaboolaAdLoader />
      <CustomAdsLoader />
      <Outbrain />
    </div>
  );
};

export default PostPage;
