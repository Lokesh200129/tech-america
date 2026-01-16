"use client";

import Outbrain from "@/components/ads/outbrain";
import Form from "./form";
import TaboolaAdLoader from "@/components/ads/taboola";
import CustomAdsLoader from "@/components/ads/custom-ads";
import RevContentAd from "@/components/ads/revcontent";

export default function Contact() {
  return (
    <div className=" pb-12 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="grid sm:grid-cols-[5fr_4fr] items-start gap-8">
        {/* Contact Form Section */}
        <div className="space-y-6">
          <h2 className="text-3xl mt-4 sm:text-4xl font-bold text-black">
            Contact Us
          </h2>
          <Form />
          <aside className="max-w-7xl mx-auto py-4">
            {/* Taboola Right rail  */}
            <div id="taboola-right-rail-thumbnails"></div>
          </aside>
        </div>

        {/* Contact Info Sidebar */}
        <div className="bg-gray-900 text-white p-6 rounded-lg space-y-4">
          <h3 className="text-xl font-semibold">Our Contact Information</h3>
          <p>📍 1234 Web Lane, Silicon City, USA</p>
          <div>
            <p className="text-lg">Or contact us at:</p>
            <p>
              📧{" "}
              <a
                href="mailto:contact@techamerica.us"
                className="underline text-blue-400"
              >
                contact@techamerica.us
              </a>
            </p>
          </div>
        </div>
        <aside className="max-w-7xl mx-auto py-4">
          {/* Taboola Right rail  */}
          <div id="taboola-right-rail-thumbnails"></div>
        </aside>
      </div>
      {/* Below Ad */}
      <aside className="w-full">
        <div id="below-ad"></div>
        <div id="taboola-below-article-thumbnails" />
      </aside>
      <RevContentAd adType="in-article" />
      <aside className="max-w-7xl mt-30 mx-auto">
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
