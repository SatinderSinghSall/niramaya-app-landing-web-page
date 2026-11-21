"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import Screen1 from "../../assets/images/app-screenshots/Screen-1.jpg";
import Screen2 from "../../assets/images/app-screenshots/Screen-2.jpg";
import Screen3 from "../../assets/images/app-screenshots/Screen-3.jpg";
import Screen4 from "../../assets/images/app-screenshots/Screen-4.jpg";
import Screen5 from "../../assets/images/app-screenshots/Screen-5.jpg";
import Screen6 from "../../assets/images/app-screenshots/Screen-6.jpg";
import Screen7 from "../../assets/images/app-screenshots/Screen-7.jpg";
import Screen8 from "../../assets/images/app-screenshots/Screen-8.jpg";
import Screen9 from "../../assets/images/app-screenshots/Screen-9.jpg";
import Screen10 from "../../assets/images/app-screenshots/Screen-10.jpg";
import Screen11 from "../../assets/images/app-screenshots/Screen-11.jpg";
import Screen12 from "../../assets/images/app-screenshots/Screen-12.jpg";
import Screen13 from "../../assets/images/app-screenshots/Screen-13.jpg";
import Screen14 from "../../assets/images/app-screenshots/Screen-14.jpg";
import Screen15 from "../../assets/images/app-screenshots/Screen-15.jpg";
import Screen16 from "../../assets/images/app-screenshots/Screen-16.jpg";
import Screen17 from "../../assets/images/app-screenshots/Screen-17.jpg";
import Screen18 from "../../assets/images/app-screenshots/Screen-18.jpg";
import Screen19 from "../../assets/images/app-screenshots/Screen-19.jpg";
import Screen20 from "../../assets/images/app-screenshots/Screen-20.jpg";
import Screen21 from "../../assets/images/app-screenshots/Screen-21.jpg";
import Screen22 from "../../assets/images/app-screenshots/Screen-22.jpg";
import Screen23 from "../../assets/images/app-screenshots/Screen-23.jpg";
import Screen24 from "../../assets/images/app-screenshots/Screen-24.jpg";
import Screen25 from "../../assets/images/app-screenshots/Screen-25.jpg";
import Screen26 from "../../assets/images/app-screenshots/Screen-26.jpg";
import Screen27 from "../../assets/images/app-screenshots/Screen-27.jpg";
import Screen28 from "../../assets/images/app-screenshots/Screen-28.jpg";

// All 28 Niramaya screenshots
const screenshots = [
  Screen1,
  Screen2,
  Screen3,
  Screen4,
  Screen5,
  Screen6,
  Screen7,
  Screen8,
  Screen9,
  Screen10,
  Screen11,
  Screen12,
  Screen13,
  Screen14,
  Screen15,
  Screen16,
  Screen17,
  Screen18,
  Screen19,
  Screen20,
  Screen21,
  Screen22,
  Screen23,
  Screen24,
  Screen25,
  Screen26,
  Screen27,
  Screen28,
];

interface AppDownloadCTAProps {
  googlePlayUrl?: string;
  appStoreUrl?: string;
}

// Arrow icons
function ArrowUpRight({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

// Google Play icon
function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
      <path
        fill="#34A853"
        d="M3.5 2.7 13 12 3.5 21.3c-.4-.3-.6-.8-.6-1.5V4.2c0-.7.2-1.2.6-1.5Z"
      />
      <path fill="#4285F4" d="m3.5 2.7 12 6.9L13 12 3.5 2.7Z" />
      <path
        fill="#FBBC04"
        d="m15.5 9.6 4.4 2.5c1.2.7 1.2 1.5 0 2.2l-4.4 2.5-2.5-4.8 2.5-2.4Z"
      />
      <path fill="#EA4335" d="m3.5 21.3 12-6.9L13 12l-9.5 9.3Z" />
    </svg>
  );
}

// Apple icon
function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7 shrink-0 fill-current"
      aria-hidden="true"
    >
      <path d="M16.45 12.82c.02-2.07 1.69-3.08 1.77-3.13-.95-1.39-2.42-1.58-2.95-1.6-1.25-.13-2.45.75-3.09.75-.65 0-1.62-.73-2.67-.71-1.37.02-2.64.81-3.34 2.05-1.42 2.46-.36 6.1 1.02 8.1.67.98 1.47 2.08 2.52 2.04 1.01-.04 1.39-.66 2.62-.66 1.22 0 1.57.66 2.64.64 1.09-.02 1.78-.99 2.45-1.97.77-1.12 1.08-2.2 1.1-2.26-.02-.01-2.06-.79-2.07-3.25ZM14.4 6.75c.56-.68.94-1.62.83-2.56-.81.03-1.8.54-2.38 1.21-.52.6-.98 1.55-.86 2.46.91.07 1.84-.46 2.41-1.11Z" />
    </svg>
  );
}

// App download button
function DownloadButton({
  href,
  platform,
}: {
  href?: string;
  platform: "google" | "apple";
}) {
  if (!href) return null;

  const isGoogle = platform === "google";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Download Niramaya on ${
        isGoogle ? "Google Play" : "App Store"
      }`}
      className={`group inline-flex min-h-[64px] min-w-[190px] items-center justify-center gap-3 rounded-2xl px-5 py-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f8d70] focus-visible:ring-offset-2 ${
        isGoogle
          ? "bg-[#203f32] text-white shadow-lg shadow-[#203f32]/15 hover:bg-[#315c49]"
          : "border border-[#d9e1d6] bg-white text-[#203f32] shadow-sm hover:border-[#9caf9a] hover:bg-[#fbfcf8]"
      }`}
    >
      {isGoogle ? <GooglePlayIcon /> : <AppleIcon />}

      <span className="flex flex-col items-start">
        <span
          className={`text-[9px] font-medium uppercase tracking-[0.12em] ${
            isGoogle ? "text-white/70" : "text-[#879287]"
          }`}
        >
          {isGoogle ? "Get it on" : "Download on the"}
        </span>

        <span
          className={`!text-[15px] font-bold leading-5 ${
            isGoogle ? "!text-white" : "!text-[#203f32]"
          }`}
        >
          {isGoogle ? "Google Play" : "App Store"}
        </span>
      </span>

      <ArrowUpRight
        color={isGoogle ? "#FFFFFF" : "#879287"}
        className="ml-1 h-4 w-4 opacity-80 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </a>
  );
}

// Main component
export default function MobileAppDownloadCTA({
  googlePlayUrl,
  appStoreUrl,
}: AppDownloadCTAProps) {
  // Active screenshot index
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatically rotate screenshots every 2 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 3) % screenshots.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  // Calculate the three screenshot positions
  const leftScreenIndex = (activeIndex + 1) % screenshots.length;
  const rightScreenIndex = (activeIndex + 2) % screenshots.length;

  return (
    <section
      id="download-app"
      aria-labelledby="download-app-heading"
      className="relative isolate overflow-hidden bg-[#f5f6ef] px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#dce8d8]/60 blur-[90px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[480px] w-[480px] rounded-full bg-[#dce5d3]/60 blur-[100px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-20">
        {/* LEFT: CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-xl lg:mx-0">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#dce5d9] bg-white/80 px-4 py-2.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b9795b] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b9795b]" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#315c49] sm:text-xs">
              Your wellness journey starts here
            </span>
          </div>

          {/* Heading */}
          <h2
            id="download-app-heading"
            className="mt-7 text-[42px] font-bold leading-[1.1] tracking-[-0.045em] text-[#203f32] sm:text-5xl lg:text-[58px] xl:text-[64px]"
          >
            Make your
            <span className="block text-[#7b9272]">wellbeing</span>a daily
            habit.
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-[510px] text-[15px] leading-[1.9] text-[#697a6e] sm:text-base lg:text-[17px]">
            A healthier you begins with small, meaningful steps. Explore
            personalized wellness, track your progress, discover yoga and
            Ayurveda, and build a lifestyle that feels right for you.
          </p>

          {/* Benefits */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
            {[
              "Personalized wellness",
              "Goals & progress",
              "Yoga & Ayurveda",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 text-sm font-medium text-[#385c48]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#dce8d9] text-[#315c49]">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                    <path
                      d="m3.5 8 3 3 6-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                {item}
              </div>
            ))}
          </div>

          {/* Download buttons */}
          <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
            <DownloadButton href={googlePlayUrl} platform="google" />

            <DownloadButton href={appStoreUrl} platform="apple" />
          </div>

          {/* Supporting text */}
          <div className="mt-6 flex items-center gap-2 text-xs text-[#879388]">
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 shrink-0 text-[#718b68]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M10 2.5 3.5 5v4.7c0 4.1 2.7 6.6 6.5 7.8 3.8-1.2 6.5-3.7 6.5-7.8V5L10 2.5Z" />

              <path
                d="m7 9.8 2 2 4-4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Your journey. Your pace. Your wellbeing.
          </div>
        </div>

        {/* RIGHT: REAL APP SCREENSHOTS */}
        <div className="relative mx-auto flex min-h-[430px] w-full max-w-[590px] items-center justify-center sm:min-h-[540px] lg:min-h-[590px]">
          {/* Decorative background circle */}
          <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#dce8d8] sm:h-[420px] sm:w-[420px] lg:h-[470px] lg:w-[470px]" />

          <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b9cdb9] sm:h-[355px] sm:w-[355px] lg:h-[395px] lg:w-[395px]" />

          {/* Soft spotlight */}
          <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-3xl" />

          {/* LEFT SCREEN */}
          <div className="absolute left-[1%] top-[17%] z-10 w-[34%] max-w-[170px] -rotate-[9deg] overflow-hidden rounded-[19px] border-[4px] border-white bg-white shadow-xl shadow-[#203f32]/10 transition-transform duration-500 hover:-translate-y-2 sm:left-[3%] sm:top-[15%] sm:rounded-[24px] sm:border-[6px]">
            <Image
              key={`left-${activeIndex}`}
              src={screenshots[leftScreenIndex]}
              alt="Niramaya app wellness experience"
              className="h-auto w-full object-cover animate-[screenshotFade_700ms_ease]"
              sizes="(max-width: 640px) 34vw, 170px"
            />
          </div>

          {/* RIGHT SCREEN */}
          <div className="absolute right-[1%] top-[19%] z-10 w-[34%] max-w-[170px] rotate-[9deg] overflow-hidden rounded-[19px] border-[4px] border-white bg-white shadow-xl shadow-[#203f32]/10 transition-transform duration-500 hover:-translate-y-2 sm:right-[3%] sm:top-[15%] sm:rounded-[24px] sm:border-[6px]">
            <Image
              key={`right-${activeIndex}`}
              src={screenshots[rightScreenIndex]}
              alt="Niramaya app personalized wellness features"
              className="h-auto w-full object-cover animate-[screenshotFade_700ms_ease]"
              sizes="(max-width: 640px) 34vw, 170px"
            />
          </div>

          {/* CENTER MAIN SCREEN */}
          <div className="relative z-20 w-[42%] max-w-[220px] overflow-hidden rounded-[23px] border-[5px] border-white bg-white shadow-[0_30px_70px_-20px_rgba(32,63,50,0.28)] transition-transform duration-500 hover:-translate-y-2 sm:w-[42%] sm:max-w-[245px] sm:rounded-[30px] sm:border-[7px]">
            <Image
              key={`center-${activeIndex}`}
              src={screenshots[activeIndex]}
              alt="Explore the Niramaya mobile application"
              className="h-auto w-full object-cover animate-[screenshotFade_700ms_ease]"
              sizes="(max-width: 640px) 42vw, 245px"
              priority
            />
          </div>

          {/* FLOATING WELLNESS CARD */}
          <div className="absolute left-0 top-[48%] z-30 hidden rounded-2xl border border-white/80 bg-white/95 px-4 py-3.5 shadow-[0_15px_40px_-15px_rgba(32,63,50,0.22)] backdrop-blur-md sm:block lg:left-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.13em] text-[#89968b]">
              YOUR WELLBEING
            </p>

            <p className="mt-1.5 text-sm font-bold text-[#203f32]">
              One day at a time.
            </p>
          </div>

          {/* FLOATING PROGRESS CARD */}
          <div className="absolute bottom-[13%] right-0 z-30 rounded-2xl bg-[#203f32] px-4 py-3.5 text-white shadow-xl shadow-[#203f32]/20 sm:bottom-[12%] sm:px-5 sm:py-4">
            <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-white/60">
              PROGRESS
            </p>

            <div className="mt-1 flex items-center gap-2">
              <p className="text-sm font-bold">Keep going</p>

              <ArrowUpRight className="h-4 w-4 text-[#c9d9bd]" />
            </div>
          </div>

          {/* Small decorative accent */}
          <div className="absolute bottom-[20%] left-[8%] z-30 hidden h-3 w-3 rounded-full border-2 border-[#b9795b] sm:block" />
        </div>
      </div>

      {/* Bottom subtle accent */}
      <div className="relative mx-auto mt-12 max-w-7xl border-t border-[#dce4d8] pt-6 sm:mt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-wide text-[#879388]">
            NIRAMAYA · EVERYDAY WELLBEING
          </p>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#315c49] transition-colors hover:text-[#78916f]"
          >
            Back to top
            <ArrowRight className="-rotate-45 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
