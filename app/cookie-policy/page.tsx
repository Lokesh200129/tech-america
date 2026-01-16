import { Metadata } from "next";
import TaboolaAdLoader from "@/components/ads/taboola";
import Outbrain from "@/components/ads/outbrain";
import CustomAdsLoader from "@/components/ads/custom-ads";
import RevContentAd from "@/components/ads/revcontent";

export const metadata: Metadata = {
  title: "Cookie Policy",
};
const data = [
  "At Tech America, we use cookies and similar tracking technologies to enhance your browsing experience, personalize content, analyze website traffic, and improve our services. This Cookie Policy explains how we use cookies, what types of cookies we utilize, and how you can manage your preferences.",

  "***What Are Cookies?",
  "Cookies are small text files stored on your device when you visit a website. They help us recognize your device, remember your preferences, and improve website functionality. Cookies allow us to offer a seamless user experience and tailor our content to suit your interests.",

  "***Types of Cookies We Use",
  "- Essential Cookies: Required for core website functionality, such as security, authentication, and page navigation. Without these cookies, the website may not function properly.",
  "- Performance Cookies: Collect anonymous data on website usage, such as page visits and loading times, to help us improve performance and user experience.",
  "- Functional Cookies: Remember your preferences (e.g., language settings, font size, and region) to provide a more personalized experience.",
  "- Advertising & Targeting Cookies: Used to deliver relevant ads based on your browsing habits and interests. These cookies may be set by third-party advertisers and help us measure the effectiveness of our marketing campaigns.",
  "- Analytics Cookies: Help us track website traffic, identify trends, and analyze user behavior through services like Google Analytics. This data helps us optimize our content and improve site functionality.",
  "- Third-Party Cookies: Some cookies are placed by third-party services integrated into our site, such as social media platforms, embedded videos, and advertising networks.",

  "***How We Use Cookies",
  "We use cookies to:",
  "- Improve website functionality and security.",
  "- Analyze visitor behavior to enhance user experience.",
  "- Provide personalized content and recommendations.",
  "- Deliver targeted advertisements that match user interests.",
  "- Ensure seamless integration with social media platforms.",
  "- Monitor website performance and detect potential issues.",

  "***Third-Party Cookies & Tracking",
  "Some cookies on our site are placed by third-party services, such as analytics providers, advertisers, and social media platforms. These third parties may collect data about your online activities across different websites to deliver personalized ads and content.",

  "***Managing Your Cookie Preferences",
  "You have control over how cookies are used on our website. You can manage or disable cookies through your browser settings. Below are links to manage cookies for popular browsers:",
  "- Google Chrome: https://support.google.com/chrome/answer/95647?hl=en",
  "- Mozilla Firefox: https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop",
  "- Microsoft Edge: https://support.microsoft.com/en-us/microsoft-edge/view-cookies-in-microsoft-edge-63947406-40ac-c3b4-7d80-1637143a6c3a",
  "- Safari: https://support.apple.com/en-us/HT201265",

  "Please note that disabling certain cookies may impact website functionality and limit your ability to access some features.",

  "***Do Not Track (DNT) Signals",
  "Some browsers allow users to send a 'Do Not Track' signal to websites. While we respect your privacy, our website does not currently respond to DNT signals due to inconsistencies in how different browsers handle them.",

  "***Changes to This Cookie Policy",
  "We may update our Cookie Policy periodically to reflect changes in technology, legal requirements, or website functionality. Any modifications will be posted on this page, and we encourage you to review our policy regularly.",

  "***Contact Us",
  "If you have any questions about our Cookie Policy or how we use cookies, please contact us at:",
  "📧 Email: contact@techamerica.us",
  "📍 Address: Tech America, 5678 Avenue Street, New York, NY 10002, USA",
];

export default function CookiePolicy() {
  return (
    <div className=" pb-12 px-4 sm:px-8 max-w-7xl w-full mx-auto mb-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4">
        Cookie Policy
      </h2>
      <aside className="max-w-7xl mx-auto py-4">
        {/* Taboola Mid Article */}
        <div id="taboola-mid-article-thumbnails"></div>
      </aside>
      <div>
        <div className="mt-8 space-y-4 break-words">
          {data.map((item, index) =>
            item.startsWith("***") ? (
              <h3 key={index} className="text-2xl font-bold mt-6">
                {item.replace("***", "")}
              </h3>
            ) : (
              <p
                key={index}
                className="text-lg sm:text-xl text-gray-800 break-words"
              >
                {item}
              </p>
            )
          )}
        </div>
        <aside className=" py-4">
          <aside className="">
            <div id="full-ad"></div>
            <RevContentAd adType="in-article" />
            <div
              className="OUTBRAIN outbrain-desktop"
              data-widget-id="AR_2"
            ></div>
            <div
              className="OUTBRAIN outbrain-mobile"
              data-widget-id="CRMB_2"
            ></div>
          </aside>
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

      <CustomAdsLoader />
      <Outbrain />
      {/* Taboola Script */}
      <TaboolaAdLoader />
    </div>
  );
}
