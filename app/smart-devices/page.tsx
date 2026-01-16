import React from "react";
import GenericPostPage from "@/components/GenericPostPage";
import data from "@/constants/smart-devices";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Devices",
};

const page = () => {
  return <GenericPostPage title="Smart Devices" articles={data} />;
};

export default page;
