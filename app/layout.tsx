import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/helper/provider";
import Script from "next/script";
import { Open_Sans } from "next/font/google";

const manrope = Open_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://techamerica.us/"),
  title: { default: "Tech America", template: `%s | Tech America` },
  description:
    "Your source for everything happening on the streets of New York.",
  openGraph: {
    url: "/",
    title: "Tech America",
    description: "",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech America",
    description: "",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-627KF1162G"
      ></Script>
      <Script id="google-analytics">
        {`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-627KF1162G');
        `}
      </Script>
      <body className={`${manrope.className}  antialiased`}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
