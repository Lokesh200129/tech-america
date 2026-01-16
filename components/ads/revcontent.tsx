"use client";
import { useAdStore } from "@/helper/ad-store";
import { useEffect, useRef } from "react";

type TAdType = "below-article" | "in-article" | "right-rail";
const ads = {
  "below-article": 288193,
  "in-article": 288194,
  "right-rail": 288195,
};

const pubId = 198987;
const RevContentAd = ({ adType }: { adType: TAdType }) => {
  const { revcontent } = useAdStore();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetId = ads[adType as keyof typeof ads];
  useEffect(() => {
    if (revcontent !== 1) return;
    if (!pubId || !widgetId) return;

    const script = document.createElement("script");
    script.src = `https://delivery.revcontent.com/${pubId}/${widgetId}/widget.js`;
    script.async = true;

    if (containerRef.current) {
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(script);
    }
  }, [widgetId, revcontent]);

  return (
    <div
      className=" my-6"
      ref={containerRef}
      data-widget-host="revcontent"
      data-pub-id={pubId}
      data-widget-id={widgetId}
    />
  );
};

export default RevContentAd;
