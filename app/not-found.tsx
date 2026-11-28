import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen min-h-[100svh] items-center justify-center overflow-hidden bg-[#f7f8f2] px-4 py-10 text-[#203b30] sm:px-6 sm:py-14">
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#dce9d5]/60 blur-[100px]" />

        <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#e5ead8]/70 blur-[110px]" />

        <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#416b50]/[0.06]" />

        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#416b50]/[0.07]" />
      </div>

      {/* Decorative botanical elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] top-[14%] hidden text-[#8ba782]/40 sm:block"
      >
        <svg width="90" height="120" viewBox="0 0 90 120" fill="none">
          <path
            d="M15 105C25 75 40 45 75 12"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M29 76C10 76 3 60 5 45C24 46 35 58 29 76Z"
            fill="currentColor"
          />
          <path
            d="M44 51C42 32 53 18 73 13C75 33 64 47 44 51Z"
            fill="currentColor"
          />
          <path
            d="M19 94C5 88 2 75 5 65C21 70 27 81 19 94Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[5%] hidden rotate-[-35deg] text-[#8ba782]/40 sm:block"
      >
        <svg width="100" height="130" viewBox="0 0 100 130" fill="none">
          <path
            d="M15 120C35 85 55 48 85 10"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M33 88C10 90 2 72 7 55C28 59 39 72 33 88Z"
            fill="currentColor"
          />
          <path
            d="M55 57C51 36 65 17 87 11C89 35 76 51 55 57Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Main content */}
      <section className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Niramaya home"
          className="group mb-8 inline-flex items-center gap-3 transition-transform duration-300 hover:scale-[1.03] sm:mb-10"
        >
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#365e45] text-xl font-black text-white shadow-lg shadow-[#365e45]/20">
            N
          </span>

          <span className="text-[25px] font-extrabold tracking-[-0.06em] text-[#203b30]">
            Niramaya
          </span>
        </Link>

        {/* 404 Illustration */}
        <div
          aria-hidden="true"
          className="relative flex h-[155px] w-full max-w-[420px] items-center justify-center sm:h-[205px] md:h-[230px]"
        >
          {/* Soft circle */}
          <div className="absolute h-[135px] w-[135px] rounded-full bg-[#e6eddf] shadow-[0_0_70px_rgba(122,157,108,0.12)] sm:h-[190px] sm:w-[190px]" />

          {/* Outer circle */}
          <div className="absolute h-[165px] w-[165px] rounded-full border border-dashed border-[#78966f]/30 sm:h-[225px] sm:w-[225px]" />

          {/* 404 */}
          <span className="relative z-10 select-none text-[clamp(105px,23vw,185px)] font-black leading-none tracking-[-0.105em] text-[#416b50] drop-shadow-[0_8px_15px_rgba(65,107,80,0.10)]">
            404
          </span>

          {/* Floating decorative star */}
          <span className="absolute right-[10%] top-[4%] rotate-12 text-3xl text-[#91ad80] sm:text-5xl">
            ✳
          </span>

          <span className="absolute bottom-[12%] left-[9%] text-xl text-[#b0c59e] sm:text-3xl">
            ✦
          </span>

          <span className="absolute right-[17%] bottom-[12%] h-3 w-3 rounded-full bg-[#a4bd91] sm:h-4 sm:w-4" />

          <span className="absolute left-[20%] top-[12%] h-2 w-2 rounded-full bg-[#78966f]" />
        </div>

        {/* Status badge */}
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#dce8d7] bg-white/70 px-4 py-2 shadow-sm shadow-[#416b50]/[0.04] backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8ba782] opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#648b61]" />
          </span>

          <span className="text-[10px] font-extrabold tracking-[0.22em] text-[#64816a] sm:text-[11px]">
            PAGE NOT FOUND
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-[650px] text-[clamp(34px,6vw,60px)] font-extrabold leading-[1.12] tracking-[-0.055em] text-[#203b30]">
          Looks like you've
          <span className="mt-1 block text-[#78966f]">lost your way.</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-[460px] px-2 text-[13px] leading-7 text-[#758177] sm:mt-6 sm:text-[15px] sm:leading-8">
          The page you're looking for seems to have wandered off. Don't worry,
          every journey has a little detour. Let's find your way back to
          wellness.
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex w-full max-w-[440px] flex-col gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
          {/* Primary button */}

          <Link
            href="/"
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-4 rounded-xl bg-[#365e45] px-8 py-4 text-sm font-bold !text-white shadow-[0_10px_25px_rgba(54,94,69,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#294c37] hover:shadow-[0_15px_30px_rgba(54,94,69,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#416b50] focus-visible:ring-offset-4 sm:w-auto"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
              <path d="M9 12h12" />
            </svg>

            <span className="text-white">Back to Home</span>
          </Link>

          {/* Secondary button */}
          <Link
            href="/wellness"
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl border border-[#dce5d8] bg-white/70 px-8 py-4 text-sm font-bold text-[#365e45] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#a9bea0] hover:bg-[#edf3e9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#416b50] focus-visible:ring-offset-4 sm:w-auto"
          >
            Explore Wellness
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>

        {/* Wellness quote */}
        <div className="mt-11 flex max-w-full items-center gap-3 sm:mt-14">
          <span className="h-px w-7 bg-[#d7dfd2] sm:w-12" />

          <p className="text-[10px] font-medium tracking-wide text-[#9aa397] sm:text-xs">
            Your journey to better wellbeing continues.
          </p>

          <span className="h-px w-7 bg-[#d7dfd2] sm:w-12" />
        </div>
      </section>

      {/* Bottom branding */}
      <div className="pointer-events-none absolute bottom-4 left-0 w-full px-3 text-center">
        <p className="text-[8px] font-semibold tracking-[0.25em] text-[#aab5a4] sm:text-[9px]">
          NIRAMAYA <span className="mx-1.5">·</span> WELLNESS
          <span className="mx-1.5">·</span> BALANCE
          <span className="mx-1.5">·</span> YOU
        </p>
      </div>
    </main>
  );
}
