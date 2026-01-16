"use client";

import { useAdStore } from "@/helper/ad-store";
import { useEffect } from "react";

export default function CustomAdsLoader() {
  const { customAd } = useAdStore();

  useEffect(() => {
    if (customAd !== 1) return;

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://server.insurifiy.com/loader.js";

    // ✅ Append it to the document so it actually loads
    document.body.appendChild(script);

    // optional cleanup if script should be removed when component unmounts
    return () => {
      document.body.removeChild(script);
    };
  }, [customAd]);

  return null;
}
