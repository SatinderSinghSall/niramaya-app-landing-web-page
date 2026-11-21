"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/constants";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=YOUR_PACKAGE_NAME";

const ADMIN_URL = "https://niramaya-admin-panel.vercel.app";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => {
    setOpen(false);
    setActionsOpen(false);
  };

  return (
    <div className="relative lg:hidden">
      {/* MENU TOGGLE */}
      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => {
          setOpen((current) => !current);
          setActionsOpen(false);
        }}
        className="
          group flex h-[44px] w-[44px]
          items-center justify-center
          rounded-[10px]
          border border-[#DEDAD1]
          bg-[#FCFBF7]
          text-[#214438]
          transition-all duration-200
          hover:border-[#214438]
          hover:bg-[#F4F1E9]
          active:scale-[0.97]
        "
      >
        {open ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 5L15 15M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 6H16M4 10H16M4 14H16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      {/* MOBILE NAVIGATION */}
      {open && (
        <div
          className="
            fixed left-3 right-3 top-[82px]
            z-50
            max-h-[calc(100dvh-100px)]
            overflow-y-auto
            rounded-[18px]
            border border-[#E2DED5]
            bg-[#FCFBF7]
            shadow-[0_20px_55px_rgba(31,52,43,0.16)]
          "
        >
          {/* MENU BRAND HEADER */}
          <div
            className="
              flex items-center justify-between
              border-b border-[#E8E4DC]
              px-5 py-[17px]
            "
          >
            <div className="flex items-center gap-3">
              <span
                className="
                  flex h-[32px] w-[32px]
                  items-center justify-center
                  rounded-[8px]
                  bg-[#214438]
                  text-[#FCFBF7]
                "
              >
                <span className="font-serif text-[17px] leading-none">N</span>
              </span>

              <div className="flex flex-col">
                <span
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.17em]
                    text-[#214438]
                  "
                >
                  Niramaya
                </span>

                <span className="mt-[3px] text-[9px] text-[#918D84]">
                  Everyday wellbeing
                </span>
              </div>
            </div>

            <span className="h-[7px] w-[7px] rounded-full bg-[#B86F52]" />
          </div>

          {/* NAVIGATION ITEMS */}
          <nav className="px-4 py-2">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`
                    group flex min-h-[58px]
                    items-center justify-between
                    border-b border-[#ECE8E0]
                    px-3 last:border-b-0
                    transition-colors duration-200
                    ${
                      isActive
                        ? "text-[#214438]"
                        : "text-[#59635C] hover:text-[#214438]"
                    }
                  `}
                >
                  <span
                    className={`
                      text-[16px] tracking-[-0.01em]
                      ${isActive ? "font-semibold" : "font-medium"}
                    `}
                  >
                    {item.label}
                  </span>

                  <span
                    className={`
                      flex h-[30px] w-[30px] shrink-0
                      items-center justify-center
                      rounded-full
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-[#214438] text-white"
                          : "bg-[#F0EEE7] text-[#858A84] group-hover:bg-[#214438] group-hover:text-white"
                      }
                    `}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 7H11.5M7.5 3L11.5 7L7.5 11"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* QUICK LINKS DROPDOWN */}
          <div className="border-t border-[#E8E4DC] bg-[#F8F6F0] p-4">
            {/* DROPDOWN HEADER */}
            <button
              type="button"
              onClick={() => setActionsOpen((prev) => !prev)}
              aria-expanded={actionsOpen}
              className="
                group flex h-[54px] w-full
                items-center justify-between
                rounded-[11px]
                border border-[#DDE3D9]
                bg-white
                px-4
                text-[#214438]
                shadow-sm
                transition-all duration-300
                hover:border-[#214438]
                hover:bg-[#F3F6F1]
                active:scale-[0.99]
              "
            >
              <span className="flex items-center gap-3">
                <span
                  className="
                    flex h-[34px] w-[34px]
                    items-center justify-center
                    rounded-[9px]
                    bg-[#214438]
                    text-white
                  "
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                </span>

                <span className="text-left">
                  <span className="block text-[12px] font-bold uppercase tracking-[0.1em]">
                    Quick Links
                  </span>

                  <span className="mt-1 block text-[10px] text-[#8A9189]">
                    Explore, download and manage
                  </span>
                </span>
              </span>

              <span
                className={`
                  flex h-[29px] w-[29px]
                  items-center justify-center
                  rounded-full bg-[#E9EFE7]
                  text-[#214438]
                  transition-transform duration-300
                  ${actionsOpen ? "rotate-180" : ""}
                `}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            {/* DROPDOWN CONTENT */}
            <div
              className={`
                grid transition-all duration-300 ease-in-out
                ${
                  actionsOpen
                    ? "mt-2.5 grid-rows-[1fr] opacity-100"
                    : "mt-0 grid-rows-[0fr] opacity-0"
                }
              `}
            >
              <div className="overflow-hidden">
                <div className="space-y-2.5">
                  {/* EXPLORE APP */}
                  <Link
                    href="/app"
                    onClick={closeMenu}
                    tabIndex={actionsOpen ? 0 : -1}
                    aria-hidden={!actionsOpen}
                    className="
                      group flex h-[50px] w-full
                      items-center justify-between
                      rounded-[10px]
                      bg-[#214438]
                      px-4
                      !text-white
                      shadow-[0_5px_14px_rgba(33,68,56,0.13)]
                      transition-all duration-300
                      hover:bg-[#18362C]
                      active:scale-[0.99]
                    "
                    style={{ color: "#FFFFFF" }}
                  >
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.1em] !text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      Explore App
                    </span>

                    <span
                      className="
                        flex h-[28px] w-[28px]
                        items-center justify-center
                        rounded-full bg-white/15
                        transition-transform duration-300
                        group-hover:translate-x-1
                      "
                      style={{ color: "#FFFFFF" }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 7H11.5M7.5 3L11.5 7L7.5 11"
                          stroke="#FFFFFF"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </Link>

                  {/* DOWNLOAD APP - GOOGLE PLAY */}
                  <a
                    href={GOOGLE_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    tabIndex={actionsOpen ? 0 : -1}
                    aria-hidden={!actionsOpen}
                    className="
                      group flex h-[50px] w-full
                      items-center justify-between
                      rounded-[10px]
                      border border-[#D9E0D7]
                      bg-white
                      px-4 text-[#214438]
                      shadow-sm
                      transition-all duration-300
                      hover:border-[#214438]
                      hover:bg-[#F0F5EF]
                      hover:shadow-md
                      active:scale-[0.99]
                    "
                  >
                    <span className="flex items-center gap-3">
                      {/* GOOGLE PLAY ICON */}
                      <svg
                        viewBox="0 0 24 24"
                        className="h-[21px] w-[21px] shrink-0"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          fill="#34A853"
                          d="M3.5 2.7 13 12 3.5 21.3c-.4-.3-.6-.8-.6-1.5V4.2c0-.7.2-1.2.6-1.5Z"
                        />
                        <path
                          fill="#4285F4"
                          d="m3.5 2.7 12 6.9L13 12 3.5 2.7Z"
                        />
                        <path
                          fill="#FBBC04"
                          d="m15.5 9.6 4.4 2.5c1.2.7 1.2 1.5 0 2.2l-4.4 2.5-2.5-4.8 2.5-2.4Z"
                        />
                        <path
                          fill="#EA4335"
                          d="m3.5 21.3 12-6.9L13 12l-9.5 9.3Z"
                        />
                      </svg>

                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                        Download App
                      </span>
                    </span>

                    <span
                      className="
                        flex h-[29px] w-[29px]
                        items-center justify-center
                        rounded-full bg-[#214438]/10
                        text-[#214438]
                        transition-all duration-300
                        group-hover:translate-y-0.5
                        group-hover:bg-[#214438]
                        group-hover:text-white
                      "
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 3v13" />
                        <path d="m7 11 5 5 5-5" />
                        <path d="M5 21h14" />
                      </svg>
                    </span>
                  </a>

                  {/* ADMIN PANEL */}
                  <a
                    href={ADMIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    tabIndex={actionsOpen ? 0 : -1}
                    aria-hidden={!actionsOpen}
                    className="
                      group flex h-[50px] w-full
                      items-center justify-between
                      rounded-[10px]
                      bg-[#B86F52]
                      px-4
                      !text-white
                      shadow-[0_5px_14px_rgba(184,111,82,0.16)]
                      transition-all duration-300
                      hover:bg-[#A96046]
                      active:scale-[0.99]
                    "
                    style={{ color: "#FFFFFF" }}
                  >
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.1em] !text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      Admin Panel
                    </span>

                    <span
                      className="
                        flex h-[28px] w-[28px]
                        items-center justify-center
                        rounded-full bg-white/15
                        transition-transform duration-300
                        group-hover:translate-x-1
                      "
                      style={{ color: "#FFFFFF" }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M7 17 17 7M7 7h10v10"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
