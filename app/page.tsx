import Hero from "@/components/home/Hero";
import IntroSection from "@/components/home/IntroSection";
import WhyNiramaya from "@/components/home/WhyNiramaya";
import FeaturesPreview from "@/components/home/FeaturesPreview";
import HowItWorksPreview from "@/components/home/HowItWorksPreview";
import WellnessPreview from "@/components/home/WellnessPreview";
import YogaAyurvedaPreview from "@/components/home/YogaAyurvedaPreview";
import GoalsProgressPreview from "@/components/home/GoalsProgressPreview";
import AppPreview from "@/components/home/AppPreview";
import FinalCTA from "@/components/home/FinalCTA";

import MobileAppDownloadCTA from "@/components/product/MobileAppDownloadCTA";

import LandingAppNotice from "@/components/home/LandingAppNotice";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <MobileAppDownloadCTA
        googlePlayUrl="https://play.google.com/store/apps/details?id=com.satinder_singh_sall.niramaya&hl=en_IN"
        appStoreUrl="YOUR_APP_STORE_URL"
      />
      <WhyNiramaya />
      <FeaturesPreview />
      <HowItWorksPreview />
      <WellnessPreview />
      <YogaAyurvedaPreview />
      <GoalsProgressPreview />
      <AppPreview />
      <MobileAppDownloadCTA
        googlePlayUrl="https://play.google.com/store/apps/details?id=com.satinder_singh_sall.niramaya&hl=en_IN"
        appStoreUrl="YOUR_APP_STORE_URL"
      />
      <FinalCTA />

      <LandingAppNotice />
    </>
  );
}
