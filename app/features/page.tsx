import type { Metadata } from "next";

import FeatureHero from "@/components/features/FeatureHero";
import FeatureGrid from "@/components/features/FeatureGrid";
import FeatureCTA from "@/components/features/FeatureCTA";

import { createMetadata } from "@/lib/seo";
import MobileAppDownloadCTA from "@/components/product/MobileAppDownloadCTA";

export const metadata: Metadata = createMetadata({
  title: "Features | Niramaya",
  description:
    "Explore Niramaya's wellness features, including personalized onboarding, health profiles, goals, progress tracking, wellness discovery, Yoga, Ayurveda and consultation.",
  path: "/features",
  keywords: [
    "Niramaya features",
    "wellness features",
    "health profile",
    "wellness goals",
    "progress tracking",
    "Yoga",
    "Ayurveda",
    "Ayurvedic consultation",
  ],
});

export default function FeaturesPage() {
  return (
    <>
      <FeatureHero />
      <FeatureGrid />
      <MobileAppDownloadCTA
        googlePlayUrl="YOUR_GOOGLE_PLAY_URL"
        appStoreUrl="YOUR_APP_STORE_URL"
      />
      <FeatureCTA />
    </>
  );
}
