import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Laptop,
  Smartphone,
  Snowflake,
  WashingMachine,
  Wrench,
} from "lucide-react";
import { getServices, type Service } from "@/lib/api";

type FeaturedService = {
  categories: string[];
  title: string;
  description: string;
  fallbackImage: string;
  alt: string;
  Icon: typeof Smartphone;
};

const featuredServices: FeaturedService[] = [
  {
    categories: ["Smartphone"],
    title: "Smartphone Repair",
    description: "Screen replacement, battery change & more.",
    fallbackImage: "/Images/phone.png",
    alt: "Smartphone repair service",
    Icon: Smartphone,
  },
  {
    categories: ["Laptop & PC"],
    title: "Laptop Servicing",
    description: "Fast and reliable laptop repair services.",
    fallbackImage: "/Images/laptop.png",
    alt: "Laptop repair service",
    Icon: Laptop,
  },
  {
    categories: ["AC"],
    title: "AC Servicing",
    description: "Keep your home cool all year round.",
    fallbackImage: "/Images/air_conditioner.png",
    alt: "Air conditioner servicing",
    Icon: Snowflake,
  },
  {
    categories: ["Refrigerator", "Washing Machine", "TV", "Electrical"],
    title: "Home Appliance Repair",
    description: "Washing machine, refrigerator, TV & more.",
    fallbackImage: "/Images/washing_machine.png",
    alt: "Home appliance repair service",
    Icon: WashingMachine,
  },
];

/** Pull the first API image that belongs to one of the card's categories. */
function pickImage(services: Service[], categories: string[]): string | null {
  const match = services.find(
    (service) => categories.includes(service.category) && Boolean(service.image)
  );
  return match?.image ?? null;
}

export async function Services() {
  let services: Service[] = [];

  try {
    const result = await getServices();
    services = result.data ?? [];
  } catch (error) {
    console.error("Failed to load featured services:", error);
  }

  return (
    <section id="services" className="mt-6 px-3 pb-6 sm:mt-8 sm:px-4 sm:pb-8">
      <div className="relative overflow-hidden rounded-[24px] bg-[#FCFAFF] px-6 pt-14 pb-14 ring-1 ring-[#F4EFFD] sm:px-8 lg:rounded-[32px] lg:px-12">
        <div
          aria-hidden="true"
          className="absolute -left-24 -top-28 h-64 w-64 rounded-[46%_54%_55%_45%/52%_48%_52%_48%] bg-[#D8C9F8] lg:-left-20 lg:-top-32 lg:h-72 lg:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -bottom-32 h-64 w-64 rounded-[54%_46%_45%_55%/48%_52%_48%_52%] bg-[#FBD3E7] lg:-right-20 lg:-bottom-36 lg:h-72 lg:w-72"
        />

        <div
          aria-hidden="true"
          className="absolute right-[8%] top-24 hidden h-14 w-16 lg:block"
        >
          <span className="absolute left-0 top-7 h-[5px] w-7 -rotate-[38deg] rounded-full bg-[#F42C8E]" />
          <span className="absolute left-4 top-1 h-[5px] w-8 -rotate-[12deg] rounded-full bg-[#F42C8E]" />
          <span className="absolute left-10 top-6 h-[5px] w-7 rotate-[34deg] rounded-full bg-[#F42C8E]" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-[#FADCEF] px-5 py-2.5 text-[15px] font-semibold text-[#1E1650]">
            <Wrench aria-hidden="true" className="h-4 w-4 text-[#7C3AED]" strokeWidth={2.5} />
            Our Services
          </span>

          <h2 className="mt-6 text-[32px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#1E1650] sm:text-[40px] lg:text-[44px]">
            Professional{" "}
            <span className="bg-gradient-to-r from-[#F42C8E] to-[#CE3AC4] bg-clip-text text-transparent">
              Repair Services
            </span>
          </h2>

          <p className="mt-4 text-base text-[#5B5B72] sm:text-lg">
            From smartphones to home appliances — FixMate has you covered!
          </p>

          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-1 w-24 rounded-full bg-gradient-to-r from-[#F42C8E] to-[#E86BB4]"
          />
        </div>

        <div className="relative z-10 mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {featuredServices.map(
            ({ categories, title, description, fallbackImage, alt, Icon }) => {
              const image = pickImage(services, categories) ?? fallbackImage;

              return (
                <article
                  key={title}
                  className="group rounded-[18px] border border-[#F1EBFB] bg-white p-3.5 shadow-[0_4px_18px_rgba(76,29,149,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(76,29,149,0.12)]"
                >
                  <div className="relative h-40 overflow-hidden rounded-[14px] bg-[#EDE4FC] sm:h-44">
                    <div
                      aria-hidden="true"
                      className="absolute -left-8 -top-10 h-28 w-28 rounded-full bg-[#E3D5FB]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-[#E3D5FB]"
                    />

                    <div className="absolute inset-3">
                      <Image
                        src={image}
                        alt={alt}
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 82vw"
                        className="object-contain"
                      />
                    </div>

                    <span className="absolute bottom-3 left-3 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-[#F1EBFB] bg-white shadow-[0_4px_12px_rgba(76,29,149,0.10)]">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 text-[#7C3AED]"
                        strokeWidth={2}
                      />
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-lg font-bold leading-snug text-[#1E1650]">{title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B6B84]">
                      {description}
                    </p>
                    <Link
                      href="/services"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                    >
                      Book Now
                      <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
                    </Link>
                  </div>
                </article>
              );
            }
          )}
        </div>

        <div className="relative z-10 mt-12 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[#7C3AED] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#7C3AED] transition-colors hover:bg-[#7C3AED] hover:text-white"
          >
            View All Services
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
