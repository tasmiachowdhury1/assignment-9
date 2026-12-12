import { Hero } from "@/components/shared/Hero";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { Suspense } from "react";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PopularCategories } from "@/components/home/PopularCategories";
import { WhyChooseFixMate } from "@/components/home/WhyChoseUs";
import { CustomerReviews } from "@/components/home/Reviews";
import { FAQ } from "@/components/home/Faq";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f6ff] via-[#f4f1fe] to-[#efe9fb]">
      <Hero />
      <Suspense
        fallback={
          <div className="py-20 text-center text-purple-600">
            Loading services...
          </div>
        }
      >
        <FeaturedServices />
      </Suspense>
      <HowItWorks />
      <PopularCategories />
      <WhyChooseFixMate />
      <CustomerReviews />
      <FAQ />
    </div>
  );
}
