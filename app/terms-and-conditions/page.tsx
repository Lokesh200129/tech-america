import { Metadata } from "next";
import TaboolaAdLoader from "@/components/ads/taboola";
import Outbrain from "@/components/ads/outbrain";
import CustomAdsLoader from "@/components/ads/custom-ads";
import RevContentAd from "@/components/ads/revcontent";

export const metadata: Metadata = {
  title: "Terms and Conditions",
};

const data = [
  "Welcome to Tech America. By accessing or using our website, you agree to comply with these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website.",

  "***Use of Our Website",
  "By using Tech America, you agree to:",
  "- Use the website for lawful purposes only.",
  "- Not engage in any activity that disrupts or interferes with our services.",
  "- Not attempt to gain unauthorized access to our website or server.",

  "***Intellectual Property",
  "All content on Tech America, including text, images, logos, and graphics, is the property of Tech America unless otherwise stated. You may not copy, distribute, or reproduce any content without our written permission.",

  "***User-Generated Content",
  "If you submit comments, reviews, or other content to our website, you grant us a non-exclusive, royalty-free license to use, modify, and display the content. You are responsible for ensuring that your submissions do not violate any laws or third-party rights.",

  "***Third-Party Links",
  "Our website may contain links to third-party websites. We are not responsible for the content, policies, or practices of any third-party sites.",

  "***Disclaimer of Warranties",
  "Tech America provides content for informational purposes only. We make no guarantees about the accuracy, reliability, or completeness of the information on our website.",

  "***Limitation of Liability",
  "To the fullest extent permitted by law, Tech America shall not be liable for any direct, indirect, or consequential damages resulting from your use of our website.",

  "***Changes to Terms and Conditions",
  "We reserve the right to update or modify these Terms and Conditions at any time. Continued use of the website after any changes constitutes acceptance of the new terms.",

  "***Governing Law",
  "These Terms and Conditions are governed by and construed in accordance with the laws of the United States and the State of New York. Any disputes shall be resolved in the applicable courts of New York.",

  "***Contact Us",
  "If you have any questions about these Terms and Conditions, please contact us at:",
  "📧 Email: contact@techamerica.us",
];

export default function TermsAndConditions() {
  return (
    <div className=" pb-12 px-4 sm:px-8 max-w-7xl mx-auto mb-8">
      <h2 className="text-3xl mt-4 sm:text-4xl font-bold text-primary">
        Terms and Conditions
      </h2>
      <aside className="max-w-7xl mx-auto py-4">
        {/* Taboola Mid Article */}
        <div id="taboola-mid-article-thumbnails"></div>
      </aside>
      <div>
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
