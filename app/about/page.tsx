import CustomAdsLoader from "@/components/ads/custom-ads";
import Outbrain from "@/components/ads/outbrain";
import RevContentAd from "@/components/ads/revcontent";
import TaboolaAdLoader from "@/components/ads/taboola";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

const data = [
  "***What is Tech America?",
  "Welcome to Tech America — your trusted destination for the latest in cutting-edge technology and smart living. We bring you in-depth insights, expert reviews, and practical guides on modern tech that enhances everyday life. From innovative wearables to intelligent home solutions, Tech America helps you stay informed, connected, and ahead of the curve.",

  "***Our Tech Categories",
  "At Tech America, we cover a wide range of technology domains designed to empower users with smarter choices. Our core categories include:",
  "- Wearables: Detailed reviews and comparisons of smartwatches, fitness bands, health trackers, and next-gen wearable technology.",
  "- Fitness Tech: Coverage of fitness-focused technology including smart gym equipment, health apps, recovery tools, and performance-tracking devices.",
  "- Smart Devices: Insights into smart home products, IoT devices, voice assistants, security systems, and connected ecosystems that simplify daily life.",
  "- Gadgets: Hands-on reviews of the latest gadgets, consumer electronics, accessories, and innovative tech products shaping the future.",

  "***Our Commitment to Tech Excellence",
  "We are committed to delivering honest, unbiased, and well-researched technology content. Our team of tech enthusiasts and industry experts rigorously tests products to ensure accuracy, transparency, and real-world value. We don’t just list specifications — we explain how technology fits into your lifestyle.",

  "***Stay Updated",
  "Stay connected with Tech America for the latest tech trends and innovations. Follow us on social media for daily updates, subscribe to our newsletter for expert recommendations and exclusive insights, and get reliable tech content delivered straight to your inbox.",

  "***Join the Tech Community",
  "Technology evolves best when knowledge is shared. Share your experiences, write reviews, and engage with fellow tech enthusiasts. Tech America is more than a tech platform — it’s a community where innovation, opinions, and smart ideas come together.",
];

export default function About() {
  return (
    <div className=" pb-12 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Main Grid Layout */}
      <div className="grid sm:grid-cols-[2fr_1fr] items-start gap-8">
        {/* Content */}
        <div>
          <h2 className="text-3xl my-4 sm:text-4xl font-bold text-primary">
            About
          </h2>
          <aside className="max-w-7xl mx-auto py-4">
            {/* Taboola Mid Article */}
            <div id="taboola-mid-article-thumbnails"></div>
          </aside>

          <div className="mt-8">
            {data.map((item, index) =>
              item.startsWith("***") ? (
                <h3 key={index} className="text-2xl font-bold mt-6">
                  {item.replace("***", "")}
                </h3>
              ) : (
                <p
                  key={index}
                  className="text-lg sm:text-xl mt-3 text-gray-800"
                >
                  {item}
                </p>
              )
            )}
          </div>

        </div>

        <aside className="max-w-7xl mx-auto py-4">
          <div id="sidebar-ad"></div>
          {/* Taboola Right rail  */}
          <div id="taboola-right-rail-thumbnails"></div>
        </aside>
      </div>
      <RevContentAd adType="in-article" />
      <aside className="max-w-7xl mt-30 mx-auto">
        {/* Below Ad */}
        <aside className="w-full">
          <div id="below-ad"></div>
          <div id="taboola-below-article-thumbnails" />
        </aside>
        <div className="OUTBRAIN outbrain-desktop" data-widget-id="AR_1"></div>
        <div className="OUTBRAIN outbrain-mobile" data-widget-id="CRMB_1"></div>
      </aside>
      <Outbrain />
      <CustomAdsLoader />
      {/* Taboola Script */}
      <TaboolaAdLoader />
    </div>
  );
}
