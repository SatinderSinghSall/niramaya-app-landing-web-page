"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import MobileMenu from "./MobileMenu";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.satinder_singh_sall.niramaya&hl=en_IN";

const ADMIN_URL = "https://niramaya-admin-panel.vercel.app";

export default function Navbar() {
  const pathname = usePathname();
  const [actionsOpen, setActionsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E7E3DA] bg-[#FCFBF7]">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
        <div className="flex h-[84px] items-center">
          {/* BRAND - UNCHANGED */}
          <Link
            href="/"
            aria-label="Niramaya home"
            className="group flex shrink-0 items-center gap-3.5"
          >
            <span
              className="
                flex h-[44px] w-[44px]
                items-center justify-center
                rounded-[10px]
                bg-[#214438]
                text-[#FCFBF7]
                transition-all duration-300
                group-hover:bg-[#B86F52]
              "
            >
              <span className="font-serif text-[22px] leading-none">N</span>
            </span>

            <span className="flex flex-col">
              <span
                className="
                  text-[19px] font-semibold leading-[1]
                  tracking-[0.17em] text-[#243A30]
                "
              >
                NIRAMAYA
              </span>

              <span
                className="
                  mt-[6px] text-[8px] font-medium
                  uppercase leading-none tracking-[0.28em]
                  text-[#8A877F]
                "
              >
                Everyday Wellbeing
              </span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION - UNCHANGED */}
          <nav className="ml-auto hidden items-center lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    group relative mx-[2px]
                    px-[18px] py-[31px]
                    text-[17px] font-medium
                    tracking-[-0.01em]
                    transition-colors duration-200
                    ${
                      isActive
                        ? "text-[#214438]"
                        : "text-[#5F6962] hover:text-[#214438]"
                    }
                  `}
                >
                  {item.label}

                  <span
                    className={`
                      absolute bottom-[19px]
                      left-[18px] right-[18px]
                      h-[2px] rounded-full
                      bg-[#B86F52]
                      origin-center transition-transform duration-300
                      ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }
                    `}
                  />
                </Link>
              );
            })}

            {/* DIVIDER - UNCHANGED */}
            <span className="mx-5 h-8 w-px bg-[#DDD9D0]" />

            {/* ==================================================
                DESKTOP QUICK LINKS DROPDOWN
            ================================================== */}
            <div className="relative ml-1 shrink-0">
              {/* DROPDOWN TRIGGER */}
              <button
                type="button"
                onClick={() => setActionsOpen((prev) => !prev)}
                aria-expanded={actionsOpen}
                aria-haspopup="true"
                aria-controls="navbar-actions-menu"
                className="
                  group inline-flex h-[47px]
                  items-center justify-center gap-3
                  rounded-[10px]
                  border border-[#C9D4CE]
                  bg-white px-5
                  text-[#214438]
                  shadow-[0_3px_10px_rgba(33,68,56,0.05)]
                  transition-all duration-300
                  hover:-translate-y-[1px]
                  hover:border-[#214438]
                  hover:bg-[#F3F6F1]
                  hover:shadow-[0_6px_16px_rgba(33,68,56,0.12)]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#718B68]
                  cursor-pointer
                "
              >
                <span className="whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.09em]">
                  Quick Links
                </span>

                <span
                  className="
                    flex h-[27px] w-[27px]
                    items-center justify-center
                    rounded-full bg-[#214438]/[0.08]
                    transition-colors duration-300
                    group-hover:bg-[#214438]/[0.13]
                  "
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${
                      actionsOpen ? "rotate-90" : ""
                    }`}
                  >
                    {actionsOpen ? (
                      <path d="M18 6 6 18M6 6l12 12" />
                    ) : (
                      <path d="M4 7h16M4 12h16M4 17h16" />
                    )}
                  </svg>
                </span>
              </button>

              {/* DROPDOWN CONTENT */}
              {actionsOpen && (
                <>
                  {/* Outside click backdrop */}
                  <button
                    type="button"
                    aria-label="Close quick links menu"
                    onClick={() => setActionsOpen(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <div
                    id="navbar-actions-menu"
                    className="
                      absolute right-0 top-[58px] z-50
                      w-[290px] max-w-[calc(100vw-32px)]
                      overflow-hidden
                      rounded-[15px]
                      border border-[#E4E6DC]
                      bg-[#FCFBF7]
                      p-2
                      shadow-[0_18px_45px_rgba(31,52,43,0.16)]
                      animate-in fade-in slide-in-from-top-2 duration-200
                    "
                  >
                    {/* DROPDOWN HEADER */}
                    <div className="px-3 pb-3 pt-2">
                      <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#899087]">
                        Niramaya
                      </p>

                      <p className="mt-1 text-[13px] font-medium text-[#214438]">
                        Explore your wellness journey
                      </p>
                    </div>

                    <div className="h-px bg-[#EAE8E0]" />

                    {/* EXPLORE APP */}
                    <Link
                      href="/app"
                      onClick={() => setActionsOpen(false)}
                      className="
                        group mt-2 flex items-center gap-3
                        rounded-[10px] p-3
                        transition-colors duration-200
                        hover:bg-[#EDF2EA]
                      "
                    >
                      <span
                        className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-[10px]
                        bg-[#214438] text-white
                      "
                      >
                        <svg
                          width="19"
                          height="19"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 12 12 4l8 8" />
                          <path d="M6 10v10h12V10" />
                          <path d="M10 20v-6h4v6" />
                        </svg>
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-semibold text-[#214438]">
                          Explore App
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#858C83]">
                          Discover Niramaya
                        </span>
                      </span>

                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0 text-[#879087] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14m-7-7 7 7-7 7" />
                      </svg>
                    </Link>

                    {/* DOWNLOAD APP */}
                    <a
                      href={GOOGLE_PLAY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setActionsOpen(false)}
                      className="
                        group flex items-center gap-3
                        rounded-[10px] p-3
                        transition-colors duration-200
                        hover:bg-[#EDF2EA]
                      "
                    >
                      <span
                        className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-[10px]
                        bg-[#E3EDE1] text-[#214438]
                      "
                      >
                        <svg
                          width="21"
                          height="21"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 3v12m-5-5 5 5 5-5" />
                          <path d="M5 17v3h14v-3" />
                        </svg>
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-semibold text-[#214438]">
                          Download App
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#858C83]">
                          Get Niramaya on Google Play
                        </span>
                      </span>

                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="
                          shrink-0 text-[#879087]
                          transition-transform
                          group-hover:-translate-y-0.5
                        "
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </a>

                    {/* ADMIN PANEL */}
                    <a
                      href={ADMIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setActionsOpen(false)}
                      className="
                        group flex items-center gap-3
                        rounded-[10px] p-3
                        transition-colors duration-200
                        hover:bg-[#EDF2EA]
                      "
                    >
                      <span
                        className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-[10px]
                        bg-[#F3E8E1] text-[#B86F52]
                      "
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-semibold text-[#214438]">
                          Admin Panel
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#858C83]">
                          Manage your platform
                        </span>
                      </span>

                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0 text-[#879087]"
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </a>

                    {/* DROPDOWN FOOTER */}
                    <div className="mt-2 border-t border-[#EAE8E0] px-3 py-3">
                      <p className="text-center text-[9px] font-medium uppercase tracking-[0.15em] text-[#A09D93]">
                        Niramaya · Everyday Wellbeing
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* SEPARATE DOWNLOAD APP BUTTON */}
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
    group ml-3
    inline-flex h-[47px]
    items-center justify-center gap-2.5
    rounded-[10px]
    border border-[#214438]/25
    bg-white px-4
    text-[#214438]
    shadow-[0_3px_10px_rgba(33,68,56,0.05)]
    transition-all duration-300
    hover:-translate-y-[1px]
    hover:border-[#214438]
    hover:bg-[#F0F5EF]
    hover:shadow-[0_6px_16px_rgba(33,68,56,0.12)]
  "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>

              <span className="whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.07em]">
                Download App
              </span>
            </a>
          </nav>

          {/* MOBILE - COMPLETELY UNCHANGED */}
          <div className="ml-auto lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>

      {/* =========================================================
          SECONDARY NAVBAR - COMPLETELY UNCHANGED
      ========================================================= */}
      <nav
        aria-label="Explore Niramaya"
        className="border-t border-[#E7E3DA] bg-[#F5F4ED]"
      >
        <div
          className="
            mx-auto max-w-[1500px]
            overflow-x-auto
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            sm:px-8 lg:px-10 xl:px-12
          "
        >
          <div
            className="
              flex w-max min-w-full items-center
              justify-start gap-0
              px-4 sm:px-0
              lg:justify-center
            "
          >
            {[
              { label: "Yoga", href: "/yoga" },
              { label: "Ayurveda", href: "/ayurveda" },
              { label: "Wellness", href: "/wellness" },
              { label: "Contact", href: "/contact" },
              { label: "Resources", href: "/resources" },
              { label: "FAQ", href: "/faq" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms & Conditions", href: "/terms" },
              { label: "Wellness Disclaimer", href: "/disclaimer" },
              { label: "Delete Account", href: "/delete-account" },
            ].map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    group relative
                    flex shrink-0 items-center
                    px-5 py-[13px]
                    text-[12px] sm:text-[13px]
                    font-medium tracking-[0.025em]
                    transition-colors duration-200
                    ${
                      isActive
                        ? "text-[#214438]"
                        : "text-[#687169] hover:text-[#214438]"
                    }
                  `}
                >
                  {item.label}

                  <span
                    className={`
                      absolute bottom-0
                      left-5 right-5
                      h-[2px] rounded-full
                      bg-[#B86F52]
                      origin-center
                      transition-transform duration-200
                      ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }
                    `}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
