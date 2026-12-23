import type { Metadata } from "next";
import { SITE_IDENTITY } from "@/site-identity";

export const metadata: Metadata = {
  title: SITE_IDENTITY.meta.title,
  description: SITE_IDENTITY.meta.description,
  openGraph: {
    title: SITE_IDENTITY.meta.title,
    description: SITE_IDENTITY.meta.description,
    url: "https://summitglobal.com",
  },
  twitter: {
    title: SITE_IDENTITY.meta.title,
    description: SITE_IDENTITY.meta.description,
  },
  alternates: {
    canonical: "https://summitglobal.com",
  },
};

const page = () => {
  return (
    <main
      className="relative flex min-h-[100dvh] w-full items-center justify-center bg-white px-4 text-center text-black"
      style={{
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      <h1 className="text-[20px] font-normal leading-snug tracking-[-0.01em] sm:text-[26px] md:text-[30px]">
        This deployment is temporarily paused
      </h1>
      <p className="absolute bottom-5 left-0 right-0 px-4 text-center text-[12px] font-normal tracking-[0.01em] text-[#666666] sm:bottom-8 sm:text-[13px]">
        bom1::jwd7w-1797845197214-60c3b84351ab
      </p>
    </main>
  );
};

export default page;
