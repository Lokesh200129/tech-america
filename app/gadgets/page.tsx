import React from "react";
import GenericPostPage from "@/components/GenericPostPage";
import data from "@/constants/gadgets";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gadgets",
};

const page = () => {
  return <GenericPostPage title="Gadgets" articles={data} />;
};

export default page;
