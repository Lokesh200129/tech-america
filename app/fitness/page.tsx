import React from "react";
import GenericPostPage from "@/components/GenericPostPage";
import data from "@/constants/fitness";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fitness",
};

const page = () => {
  return <GenericPostPage title="Fitness" articles={data} />;
};

export default page;
