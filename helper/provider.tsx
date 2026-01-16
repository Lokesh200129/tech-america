"use client";
import { useEffect } from "react";
import { useAdStore } from "./ad-store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    useAdStore.getState().fetchAdConfig();
  }, []);

  return (
    <main className="bg-gray-100">
      <Header />
      <div className="pt-8 lg:pt-12 container mx-auto px-4 lg:px-8">
        {children}
      </div>
      <Footer />
    </main>
  );
}
