import Image from "next/image";

const features = [
  {
    icon: "/Images/03_shield_check_icon-Photoroom.png",
    lines: ["Verified", "Technicians"],
  },
  {
    icon: "/Images/04_lightning_icon-Photoroom.png",
    lines: ["Fast & Reliable", "Service"],
  },
  {
    icon: "/Images/05_payment_card_icon-Photoroom.png",
    lines: ["Secure Online", "Payment"],
  },
  {
    icon: "/Images/06_headset_support_icon-Photoroom.png",
    lines: ["24/7 Customer", "Support"],
  },
];

export function Hero() {
  return (
    <section className="px-3 pb-6 sm:px-4 sm:pb-8">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[24px] bg-white px-6 pt-9 pb-8 shadow-[0_12px_44px_rgba(76,29,149,0.08)] ring-1 ring-[#F1ECFC] sm:px-8 lg:rounded-[32px] lg:px-12 lg:pt-14 lg:pb-12">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">


          <div className="relative z-10 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#FBE3F0] px-4 py-2 text-[13px] font-medium text-[#1E1650] sm:text-sm self-start">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#F42C8E]"
              />
              Smart Repair. Hassle-Free.
            </span>

            <h1 className="mt-6 text-[40px] font-extrabold leading-[1.06] tracking-[-0.02em] text-[#1E1650] sm:text-5xl lg:text-[64px]">
              Your Trusted
              <br />
              <span className="bg-gradient-to-r from-[#F42C8E] to-[#CE3AC4] bg-clip-text text-transparent">
                Repair
              </span>{" "}
              Partner
            </h1>

            <p className="mt-5 max-w-[34rem] text-base leading-[1.65] text-[#4B4B66] sm:text-lg">
              Book expert technicians for your devices
              <br className="hidden sm:block" />
              {" "}and home appliances — anytime, anywhere.
            </p>

            <form
              className="relative mt-8 max-w-[34rem] sm:mt-10"
              role="search"
              action="/services"
              method="get"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search for services
              </label>

              <Image
                src="/Images/07_search_icon-Photoroom.png"
                alt=""
                width={21}
                height={21}
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-1/2 h-[21px] w-[21px] -translate-y-1/2 object-contain"
              />

              <input
                id="hero-search"
                type="search"
                name="q"
                placeholder="Search for services..."
                className="h-14 w-full rounded-full border border-[#E9E3F7] bg-white pl-14 pr-[116px] text-[15px] text-[#1E1650] shadow-[0_2px_12px_rgba(76,29,149,0.05)] outline-none transition placeholder:text-[#9A97B4] focus:border-[#C4B5FD] focus:ring-4 focus:ring-[#7C3AED]/10 [&::-webkit-search-cancel-button]:hidden sm:h-16 sm:pr-[128px]"
              />

              <button
                type="submit"
                className="cursor-pointer absolute right-1.5 top-1/2 flex h-[calc(100%-12px)] -translate-y-1/2 items-center justify-center rounded-full bg-[#7C3AED] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#6D28D9] sm:px-7"
              >
                Search
              </button>
            </form>
          </div>

          <div className="relative flex min-h-[240px] flex-col justify-end sm:min-h-[300px] lg:min-h-[400px]">
            <Image
              src="/Images/hero-person.png"
              alt="FixMate technician repairing a smartphone"
              width={1582}
              height={994}
              loading="eager"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="relative z-10 w-full max-w-[560px] self-center lg:max-w-none"
            />
          </div>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6 lg:mt-16 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0">
          {features.map((feature) => (
            <li
              key={feature.lines.join(" ")}
              className="flex items-center gap-3.5 lg:border-l lg:border-[#EDE7FA] lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <Image
                src={feature.icon}
                alt=""
                width={48}
                height={48}
                className="h-11 w-11 shrink-0 object-contain"
              />

              <span className="text-[15px] font-medium leading-snug text-[#1E1650]">
                {feature.lines[0]}
                <br />
                {feature.lines[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
