import { Hero } from "@/components/shared/Hero";
import { Navbar } from "@/components/shared/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f6ff] via-[#f4f1fe] to-[#efe9fb]">
      <Navbar />
      <Hero />
    </div>
  );
}
