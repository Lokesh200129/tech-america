import { Metadata } from "next";
import TaboolaAdLoader from "@/components/ads/taboola";
import Outbrain from "@/components/ads/outbrain";
import CustomAdsLoader from "@/components/ads/custom-ads";
import RevContentAd from "@/components/ads/revcontent";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

const data = [
  "At Tech America, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website.",

  "***Information We Collect",
  "We may collect the following types of information:",
  "- Personal Information: When you subscribe, contact us, or interact with our site, we may collect your name, email address, and other details.",
  "- Non-Personal Information: We automatically collect data such as your IP address, browser type, operating system, and browsing behavior through cookies and analytics tools.",

  "***How We Use Your Information",
  "We use the collected information to:",
  "- Provide and improve our website and services.",
  "- Personalize your experience and deliver relevant content.",
  "- Respond to inquiries and provide customer support.",
  "- Analyze website traffic and user engagement.",
  "- Ensure security and prevent fraudulent activities.",

  "***Cookies and Tracking Technologies",
  "We use cookies to enhance your experience, analyze traffic, and deliver personalized content. You can manage your cookie preferences through your browser settings.",

  "***Third-Party Sharing",
  "We do not sell or rent your personal information. However, we may share data with third parties in the following cases:",
  "- With service providers who assist us in website operations.",
  "- When required by law or to protect our legal rights.",
  "- With advertisers and analytics providers to enhance user experience.",

  "***Data Security",
  "We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, or disclosure. However, no online transmission is completely secure, and we cannot guarantee absolute security.",

  "***Your Rights and Choices",
  "Depending on your location, you may have the right to:",
  "- Access, correct, or delete your personal data.",
  "- Opt out of marketing communications.",
  "- Disable cookies through your browser settings.",
  "- Request information about how we process your data.",

  "***Third-Party Links",
  "Our website may contain links to third-party sites. We are not responsible for their privacy policies or practices.",

  "***Changes to This Privacy Policy",
  "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review it periodically.",

  "***Contact Us",
  "If you have any questions or concerns about this Privacy Policy, please contact us at:",
  "📧 Email: contact@techamerica.us",
];

export default function PrivacyPolicy() {
  return (
    <div className=" pb-12 px-4 sm:px-8 max-w-7xl mx-auto mb-8">
      <h2 className="text-3xl mt-4 sm:text-4xl font-bold text-primary">
        Privacy Policy
      </h2>
      <aside className=" py-4">
        <div id="full-ad"></div>
        <RevContentAd adType="in-article" />
        {/* Taboola Mid Article */}
        <div id="taboola-mid-article-thumbnails"></div>
      </aside>
      <aside className="col-span-full order-2">
        <div className="OUTBRAIN outbrain-desktop" data-widget-id="AR_2"></div>
        <div className="OUTBRAIN outbrain-mobile" data-widget-id="CRMB_2"></div>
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
          <div id="taboola-right-rail-thumbnails"></div>
          <div
            className="OUTBRAIN outbrain-desktop"
            data-widget-id="SB_1"
          ></div>
          <RevContentAd adType="right-rail" />
          <div id="sidebar-ad"></div>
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
