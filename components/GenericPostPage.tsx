"use client";

import React, { Fragment, useState } from "react";
import Outbrain from "@/components/ads/outbrain";
import TaboolaAdLoader from "@/components/ads/taboola";
import CustomAdsLoader from "./ads/custom-ads";
import { getRandomArticles } from "@/helper/randomArticles";
import CardBig, { CardSmall } from "./cards";
import SideBar from "./side-bar";
import RevContentAd from "./ads/revcontent";

interface GenericPostPageProps {
  title: string;
  articles: TArticle[];
}

const GenericPostPage: React.FC<GenericPostPageProps> = ({
  title,
  articles,
}) => {
  const randomArticles = getRandomArticles(articles, 4);
  const [visibleCount, setVisibleCount] = useState(40);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      if (visibleCount < articles.length) {
        setVisibleCount(visibleCount + 10);
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <main className="grid grid-cols-1 gap-12">
      <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-wide text-[#2E42A5] ">
        {title}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {randomArticles.map((article, index) => (
          <CardBig article={article} key={index} />
        ))}
      </div>

      <aside className="max-w-7xl mx-auto py-4">
        <div id="taboola-mid-article-thumbnails"></div>
      </aside>
      <div className="grid lg:grid-cols-[1fr_24rem] gap-12 items-start">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 items-start">
          {articles.slice(0, visibleCount).map((article, index) => (
            <Fragment key={article.title}>
              <CardSmall article={article} />
              {/* Taboola Mid Article */}
              {index === 11 && (
                <div id="full-ad" className="col-span-full"></div>
              )}
              {index === 9 && (
                <div className="col-span-full">
                  <RevContentAd adType="in-article" />
                </div>
              )}
              {index === 5 && (
                <aside className="col-span-full">
                  <div
                    className="OUTBRAIN outbrain-desktop"
                    data-widget-id="AR_2"
                  ></div>
                  <div
                    className="OUTBRAIN outbrain-mobile"
                    data-widget-id="CRMB_2"
                  ></div>
                </aside>
              )}
            </Fragment>
          ))}

          {
            // Load more button
            visibleCount < articles.length && (
              <button
                className="bg-blue-600 hover:bg-blue-700 col-span-full text-white font-bold py-2 px-4 rounded"
                onClick={loadMore}
              >
                {isLoading ? "Loading..." : "Load More"}
              </button>
            )
          }
        </div>

        <SideBar />
      </div>

      {/* Outbrain Ads Bottom */}
      <aside className="max-w-7xl mt-30 mx-auto">
        <div id="below-ad"></div>
        <RevContentAd adType="in-article" />
        <div className="OUTBRAIN outbrain-desktop" data-widget-id="AR_1"></div>
        <div className="OUTBRAIN outbrain-mobile" data-widget-id="CRMB_1"></div>
      </aside>

      {/* Taboola Below Article */}
      <aside className="max-w-7xl mx-auto py-4">
        <div id="taboola-below-article-thumbnails"></div>
      </aside>

      <CustomAdsLoader />
      <TaboolaAdLoader />
      <Outbrain />
    </main>
  );
};

export default GenericPostPage;
