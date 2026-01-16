import data1 from "@/constants/smart-devices";
import data2 from "@/constants/gadgets";
import data3 from "@/constants/fitness";
import data4 from "@/constants/wearables";
import Outbrain from "@/components/ads/outbrain";
import allArticles from "@/constants/all";
import TaboolaAdLoader from "@/components/ads/taboola";
import CustomAdsLoader from "@/components/ads/custom-ads";
import CardBig, { CardSmall } from "@/components/cards";
import SideBar from "@/components/side-bar";
import { getRandomArticles } from "@/helper/randomArticles";
import RevContentAd from "@/components/ads/revcontent";

const categories = [
  {
    title: "Smart Devices",
    data: data1.slice(0, 10),
  },
  {
    title: "Gadgets",
    data: data2.slice(0, 10),
  },
  {
    title: "Fitness",
    data: data3.slice(0, 10),
  },
  {
    title: "Wearables",
    data: data4.slice(0, 10),
  },
];

const trendingPosts = getRandomArticles(allArticles, 7);

const page = () => {
  return (
    <section className="grid grid-cols-1 gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {trendingPosts.map((article, index) => (
          <div key={index} className={index === 0 ? "sm:col-span-2" : ""}>
            <CardBig article={article} />
          </div>
        ))}
      </div>

      {/* Mid Article Ad */}
      <aside className=" py-4">
        <aside className="col-span-full order-2">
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
        <div id="taboola-mid-article-thumbnails"></div>
      </aside>

      <div className="grid lg:grid-cols-[1fr_24rem] gap-12 items-start">
        <div className="grid grid-cols-1 items-start gap-8 divide-y-2">
          {categories.map((category, index) => (
            <div key={index} className="pb-8">
              <h2
                className={`text-3xl mt-4 sm:text-4xl font-bold ${index % 2 === 0 ? "text-blue-600" : "text-red-500"
                  }`}
              >
                {category.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
                {category.data.map((article, index) => (
                  <div key={index}>
                    <CardSmall article={article} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <SideBar />
      </div>
      {/* Bottom Ads */}

      <aside className="max-w-7xl mt-30 mx-auto">
        <div id="below-ad"></div>
        <RevContentAd adType="in-article" />
        <div className="OUTBRAIN outbrain-desktop" data-widget-id="AR_1"></div>
        <div className="OUTBRAIN outbrain-mobile" data-widget-id="CRMB_1"></div>
      </aside>

      <aside className="max-w-7xl mx-auto py-4">
        <div id="taboola-below-article-thumbnails"></div>
      </aside>
      <CustomAdsLoader />
      <TaboolaAdLoader />
      <Outbrain />
    </section>
  );
};

export default page;
