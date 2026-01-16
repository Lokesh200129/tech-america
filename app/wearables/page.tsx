import React from "react";
import GenericPostPage from "@/components/GenericPostPage";
import data from "@/constants/wearables";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wearables",
};

const page = () => {
  return <GenericPostPage title="Wearables" articles={data} />;
};

export default page;
