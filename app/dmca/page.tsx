import { Metadata } from "next";
import TaboolaAdLoader from "@/components/ads/taboola";
import Outbrain from "@/components/ads/outbrain";
import CustomAdsLoader from "@/components/ads/custom-ads";
import RevContentAd from "@/components/ads/revcontent";

export const metadata: Metadata = {
  title: "DMCA",
};

const data = [
  "Tech America respects intellectual property rights and complies with the Digital Millennium Copyright Act (DMCA). This policy outlines the procedures for reporting copyright infringements and how we handle such claims.",

  "***Reporting Copyright Infringements",
  "If you believe that content on Tech America infringes your copyright, you may submit a DMCA takedown request. The request must include:",
  "- A description of the copyrighted work that is allegedly infringed.",
  "- The exact URL or location of the infringing material.",
  "- Your contact information, including name, email, and phone number.",
  "- A statement confirming that you have a good faith belief that the use of the material is unauthorized.",
  "- A declaration that the information provided is accurate and that you are the copyright owner or authorized to act on their behalf.",
  "- Your physical or electronic signature.",

  "***How to Submit a DMCA Notice",
  "Send your DMCA takedown request to:",
  "📧 Email: contact@techamerica.us",

  "***Counter-Notification Process",
  "If you believe that content was removed in error or misidentified, you may file a counter-notification. Your counter-notice must include:",
  "- Identification of the removed content and its location before removal.",
  "- A statement under penalty of perjury that you believe the content was removed in error.",
  "- Your contact details, including full name, address, and phone number.",
  "- A statement consenting to the jurisdiction of your local federal court.",
  "- Your physical or electronic signature.",

  "***Repeat Infringers",
  "Tech America reserves the right to terminate user accounts or restrict access to our platform for repeat copyright infringers.",

  "***Changes to This Policy",
  "We may update this DMCA Policy as needed. Please review this page periodically for any changes.",

  "***Contact Us",
  "For any questions regarding this policy, contact us at:",
  "📧 Email: contact@techamerica.us",
];

export default function DMCA() {
  return (
    <div className=" pb-12 px-4 sm:px-8 max-w-7xl mx-auto mb-8">
      <div className="grid sm:grid-cols-[4fr_1fr] items-start gap-8">
        <div>
          <h2 className="text-3xl mt-4 sm:text-4xl font-bold text-primary">
            DMCA
          </h2>
          <aside className="max-w-7xl mx-auto py-4">
            {/* Taboola Mid Article */}
            <div id="taboola-mid-article-thumbnails"></div>
          </aside>
          <div className="mt-12 space-y-4">
            {data.map((item, index) =>
              item.startsWith("***") ? (
                <h3 key={index} className="text-2xl font-bold mt-6">
                  {item.replace("***", "")}
                </h3>
              ) : (
                <p key={index} className="text-lg sm:text-xl text-gray-800">
                  {item}
                </p>
              )
            )}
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
