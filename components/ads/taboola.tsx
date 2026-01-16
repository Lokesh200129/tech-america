/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useAdStore } from "@/helper/ad-store";
import { useEffect } from "react";

const units = [
  {
    mode: "alternating-thumbnails-a",
    container: "taboola-below-article-thumbnails",
    placement: "Below Article Thumbnails",
    target_type: "mix",
  },
  {
    mode: "thumbnails-a-mid",
    container: "taboola-mid-article-thumbnails",
    placement: "Mid Article Thumbnails",
    target_type: "mix",
  },
  {
    mode: "rr-thumbnails-a",
    container: "taboola-right-rail-thumbnails",
    placement: "Right Rail Thumbnails",
    target_type: "mix",
  },
  { flush: true },
];

const TaboolaAdLoader = () => {
  const { taboola } = useAdStore();
  useEffect(() => {
    if (taboola !== 1) return;
    // if (localStorage.getItem("shouldReload")) {
    //   localStorage.removeItem("shouldReload");
    //   return window.location.reload();
    // }
    // localStorage.setItem("shouldReload", "1");

    (window as any)._taboola = (window as any)._taboola || [];
    (window as any)._taboola.push({ article: "auto" });

    //taboola script
    if (document.getElementById("tb_loader_script")) {
      units.forEach((unit) => {
        (window as any)._taboola = (window as any)._taboola || [];
        (window as any)._taboola.push(unit);
      });
    } else {
      const script = document.createElement("script");
      script.src = "//cdn.taboola.com/libtrc/piyushsgd-network/loader.js";
      script.async = true;
      script.id = "tb_loader_script";
      script.onload = () => {
        units.forEach((unit) => {
          (window as any)._taboola = (window as any)._taboola || [];
          (window as any)._taboola.push(unit);
        });
      };
      document.body.appendChild(script);
    }
  }, [taboola]);

  return null;
};

export default TaboolaAdLoader;
